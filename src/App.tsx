import { useCallback, useEffect, useState, type PointerEvent, type ReactNode } from 'react'
import GitField from './GitField'
import { copy, type Lang } from './content'

const IDS = ['about', 'cv', 'services', 'skills', 'projects', 'contact'] as const
const TAGS = ['init', 'main', 'HEAD']
const ICONS = [
  <path key="0" d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  <g key="1"><circle cx="6" cy="12" r="3" /><circle cx="18" cy="12" r="3" /><path d="M9 12h6" /></g>,
  <path key="2" d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5" />,
  <g key="3"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></g>,
]

const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <article className={`card ${className}`} onPointerMove={spot}>{children}</article>
)

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem('lang') === 'en' ? 'en' : 'de' } catch { return 'de' }
  })
  const [act, setAct] = useState(-1)
  const [copied, setCopied] = useState(false)
  const onActive = useCallback((i: number) => setAct(i), [])
  const ids = IDS as unknown as string[]
  const c = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* Speicher nicht verfügbar */ }
  }, [lang])

  const copyMail = async () => {
    try { await navigator.clipboard.writeText(c.contact.mail); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignorieren */ }
  }

  return (
    <>
      <GitField ids={ids} onActive={onActive} />
      <header className="top">
        <nav aria-label="Navigation">
          {IDS.map((id, i) => (
            <a key={id} href={`#${id}`} aria-current={act === i ? 'true' : undefined}><span>{c.nav[id]}</span></a>
          ))}
        </nav>
        <button className="lang" onClick={() => setLang(lang === 'de' ? 'en' : 'de')} aria-label={lang === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}>
          {lang === 'de' ? 'EN' : 'DE'}
        </button>
      </header>

      <main>
        <section className="hero">
          <h1>{c.hero.name}</h1>
          <p className="lead">{c.hero.lead}</p>
          <a className="cta" href="#contact">{c.hero.cta}</a>
        </section>

        <section id="about" className="sec">
          <h2>{c.about.title}</h2>
          <p className="statement">{c.about.text}</p>
        </section>

        <section id="cv" className="sec">
          <h2>{c.cv.title}</h2>
          <div className="tl">
            {c.cv.items.map((it, i) => (
              <div className="tli" key={it.t}>
                <Card>
                  <code className="tag">{TAGS[i]}</code>
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                </Card>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="sec">
          <h2>{c.services.title}</h2>
          <div className="grid">
            {c.services.items.map((it, i) => (
              <Card key={it.t}>
                <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[i]}</svg>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
              </Card>
            ))}
          </div>
        </section>

        <section id="skills" className="sec">
          <h2>{c.skills.title}</h2>
          <Card className="skills">
            {c.skills.items.map((g) => (
              <div className="skill-row" key={g.t}>
                <span className="skill-label">{g.t}</span>
                <ul>{g.d.split(', ').map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </Card>
        </section>

        <section id="projects" className="sec">
          <h2>{c.projects.title}</h2>
          <Card className="ghost">
            <code className="tag">feature/erstes-projekt</code>
            <p>{c.projects.empty}</p>
          </Card>
        </section>

        <section id="contact" className="sec">
          <h2>{c.contact.title}</h2>
          <Card className="contact">
            <p>{c.contact.text}</p>
            <a className="mail" href={`mailto:${c.contact.mail}`}>{c.contact.mail}</a>
            <button className="copy" onClick={copyMail}>{copied ? c.contact.copied : c.contact.copy}</button>
          </Card>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Daniel Reuther</span>
        <a href="#about">{c.footer.legal}</a>
        <a href="#about">{c.footer.privacy}</a>
      </footer>
    </>
  )
}
