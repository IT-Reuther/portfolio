import { useEffect, useRef } from 'react'

// Der Commit-Graph liegt im Hero als Horizont unter dem Namen. Beim Scrollen blendet er in eine
// schmale Leiste am oberen Rand über: die Abschnitte sind Commits auf einer Linie, der Fortschritt wird blau.
type Br = { x0: number; x1: number; o: number }
type Dot = { x: number; o: number }

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const OFF = [-0.14, -0.07, 0.07, 0.14]
const BAR = 64, LY = 46
const SIGNAL = '91,157,255'

export default function GitField({ ids, onActive }: { ids: string[]; onActive: (i: number) => void }) {
  const bgRef = useRef<HTMLCanvasElement>(null)
  const barRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const a = bgRef.current, b = barRef.current
    const A = a?.getContext('2d'), B = b?.getContext('2d')
    if (!a || !b || !A || !B) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, last = -2
    let nx: number[] = [], labels: string[] = [], tops: number[] = [], brs: Br[] = [], dots: Dot[] = []

    const build = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; h = innerHeight
      a.width = w * dpr; a.height = h * dpr; b.width = w * dpr; b.height = BAR * dpr
      A.setTransform(dpr, 0, 0, dpr, 0, 0); B.setTransform(dpr, 0, 0, dpr, 0, 0)
      const links = [...document.querySelectorAll<HTMLAnchorElement>('.top nav a')]
      nx = links.map((l) => { const r = l.getBoundingClientRect(); return r.left + r.width / 2 })
      labels = links.map((l) => l.textContent ?? '')
      tops = ids.map((id) => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + scrollY : 0 })
      const r = rng(5)
      brs = []; dots = []
      OFF.forEach((_, o) => {
        let x = 0.04 + r() * 0.15
        while (x < 0.9) {
          const len = 0.14 + r() * 0.22
          const br = { x0: x, x1: Math.min(x + len, 0.97), o }
          brs.push(br)
          dots.push({ x: br.x0 + (br.x1 - br.x0) * (0.3 + r() * 0.4), o })
          x += len + 0.08 + r() * 0.2
        }
      })
    }

    const hero = (t: number, sy: number, e: number, act: number) => {
      A.clearRect(0, 0, w, h)
      const al = 1 - e
      if (al <= 0.01) return
      const my = h * 0.78 - sy
      const d = Math.min(60, w * 0.05)
      const yy = (o: number) => my + o * h
      const branch = (br: Br) => {
        const x0 = br.x0 * w, x1 = br.x1 * w, y = yy(OFF[br.o])
        A.moveTo(x0, my); A.bezierCurveTo(x0 + d / 2, my, x0 + d / 2, y, x0 + d, y)
        A.lineTo(x1 - d, y); A.bezierCurveTo(x1 - d / 2, y, x1 - d / 2, my, x1, my)
      }
      A.globalAlpha = al; A.lineWidth = 1; A.setLineDash([])
      A.strokeStyle = 'rgba(130,150,180,0.22)'
      A.beginPath(); A.moveTo(0, my); A.lineTo(w, my); brs.forEach(branch); A.stroke()
      A.strokeStyle = `rgba(${SIGNAL},0.85)`; A.setLineDash([3, 46])
      A.lineDashOffset = still ? 0 : -t / 28
      A.beginPath(); A.moveTo(0, my); A.lineTo(w, my); A.stroke()
      brs.forEach((br, i) => { A.lineDashOffset = still ? 0 : -(t / 28 + i * 19); A.beginPath(); branch(br); A.stroke() })
      A.setLineDash([])
      dots.forEach((dt) => {
        const pulse = still ? 0.5 : 0.5 + 0.5 * Math.sin(t / 900 + dt.x * 40)
        A.beginPath(); A.arc(dt.x * w, yy(OFF[dt.o]), 3.5, 0, Math.PI * 2)
        A.fillStyle = '#1b1e23'; A.fill(); A.strokeStyle = `rgba(${SIGNAL},${0.4 + 0.45 * pulse})`; A.stroke()
      })
      nx.forEach((x, i) => {
        A.beginPath(); A.arc(x, my, 5, 0, Math.PI * 2)
        A.fillStyle = i <= act ? `rgb(${SIGNAL})` : '#1b1e23'; A.fill()
        A.strokeStyle = `rgb(${SIGNAL})`; A.stroke()
        if (w >= 760) { A.fillStyle = '#8d95a3'; A.font = '12px "IBM Plex Mono", monospace'; A.textAlign = 'center'; A.fillText(labels[i], x, my + 24) }
      })
      A.globalAlpha = 1
    }

    const bar = (t: number, e: number, act: number) => {
      b.style.opacity = String(e)
      if (e <= 0.01) return
      B.clearRect(0, 0, w, BAR)
      B.fillStyle = '#1b1e23'; B.fillRect(0, 0, w, BAR)
      B.fillStyle = '#2e333c'; B.fillRect(0, BAR - 1, w, 1)
      B.lineWidth = 1; B.setLineDash([]); B.strokeStyle = 'rgba(130,150,180,0.22)'
      const d = 14
      B.beginPath(); B.moveTo(0, LY); B.lineTo(w, LY)
      brs.forEach((br) => {
        const x0 = br.x0 * w, x1 = br.x1 * w, y = LY + 6 + (br.o % 2) * 5
        B.moveTo(x0, LY); B.bezierCurveTo(x0 + d / 2, LY, x0 + d / 2, y, x0 + d, y)
        B.lineTo(x1 - d, y); B.bezierCurveTo(x1 - d / 2, y, x1 - d / 2, LY, x1, LY)
      })
      B.stroke()
      const ax = act >= 0 ? nx[act] : 0
      B.strokeStyle = `rgb(${SIGNAL})`; B.lineWidth = 1.5
      B.beginPath(); B.moveTo(0, LY); B.lineTo(ax, LY); B.stroke()
      B.lineWidth = 1; B.strokeStyle = `rgba(${SIGNAL},0.6)`; B.setLineDash([3, 40]); B.lineDashOffset = still ? 0 : -t / 28
      B.beginPath(); B.moveTo(ax, LY); B.lineTo(w, LY); B.stroke(); B.setLineDash([])
      nx.forEach((x, i) => {
        B.beginPath(); B.arc(x, LY, 4.5, 0, Math.PI * 2)
        B.fillStyle = i <= act ? `rgb(${SIGNAL})` : '#1b1e23'; B.fill()
        B.strokeStyle = i <= act ? `rgb(${SIGNAL})` : '#5c6676'; B.stroke()
        if (i === act) {
          B.beginPath(); B.arc(x, LY, 8 + (still ? 0 : 2 * Math.sin(t / 500)), 0, Math.PI * 2)
          B.strokeStyle = `rgba(${SIGNAL},0.4)`; B.stroke()
        }
      })
    }

    const frame = (t: number) => {
      const sy = scrollY
      const p = clamp(sy / (h * 0.55))
      const e = p * p * (3 - 2 * p)
      let act = -1
      tops.forEach((tp, i) => { if (tp <= sy + h * 0.4) act = i })
      if (act !== last) { last = act; onActive(act) }
      document.body.dataset.bar = e > 0.5 ? '1' : '0'
      document.documentElement.style.setProperty('--e', e.toFixed(3))
      hero(t, sy, e, act); bar(t, e, act)
    }
    const loop = (t: number) => { frame(t); raf = requestAnimationFrame(loop) }
    const rebuild = () => { build(); frame(0) }

    build()
    if (still) { frame(0); addEventListener('scroll', () => frame(0), { passive: true }) } else raf = requestAnimationFrame(loop)
    const ro = new ResizeObserver(rebuild)
    ro.observe(document.body)
    addEventListener('resize', rebuild)
    document.fonts?.ready.then(rebuild)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('resize', rebuild) }
  }, [ids, onActive])

  return (
    <>
      <canvas ref={bgRef} className="field" aria-hidden="true" />
      <canvas ref={barRef} className="bar" aria-hidden="true" />
    </>
  )
}
