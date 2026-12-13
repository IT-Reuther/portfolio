// Alle Texte an einer Stelle. Platzhalter sind mit „TODO" markiert.
const de = {
  nav: { about: 'Profil', cv: 'Werdegang', services: 'Leistungen', skills: 'Kenntnisse', projects: 'Projekte', contact: 'Kontakt' },
  hero: {
    name: 'Daniel Reuther',
    lead: 'Softwareentwickler mit rund fünf Jahren Praxis. Ich baue Anwendungen, verbinde Systeme und sorge dafür, dass sie laufen.',
    cta: 'Kontakt aufnehmen',
  },
  about: {
    title: 'Profil',
    text: 'Nach meiner Ausbildung zum Fachinformatiker für Anwendungsentwicklung habe ich vor allem mit Java und Spring Boot Unternehmensanwendungen entwickelt, betreut und modernisiert. Aktuell arbeite ich mich in Plattform-Engineering und agentische Entwicklung ein.',
  },
  cv: {
    title: 'Werdegang',
    items: [
      { t: 'Ausbildung', d: 'Fachinformatiker Anwendungsentwicklung' }, // TODO: Jahre, Betrieb
      { t: 'Berufserfahrung', d: 'Rund fünf Jahre Entwicklung mit Java und Spring Boot: Web-Anwendungen, Schnittstellen, Datenbanken.' },
      { t: 'Aktuell', d: 'Plattform-Engineering, Container und automatisierte Pipelines.' },
    ],
  },
  services: {
    title: 'Leistungen',
    items: [
      { t: 'Softwareentwicklung', d: 'Web-Anwendungen und Backends mit Java, Spring Boot und React.' },
      { t: 'Schnittstellen und Integration', d: 'Systeme sauber verbinden, von der Datenbank bis zur API.' },
      { t: 'Modernisierung', d: 'Bestehende Anwendungen Schritt für Schritt auf einen aktuellen Stand bringen.' },
      { t: 'IT-Support', d: 'PC-Wartung und Hilfe bei alltäglichen IT-Problemen.' },
    ],
  },
  skills: {
    title: 'Kenntnisse',
    items: [
      { t: 'Entwicklung', d: 'Java, Spring Boot, TypeScript, React, SQL' },
      { t: 'Daten und Sicherheit', d: 'Oracle, PostgreSQL, Keycloak, OIDC' },
      { t: 'Betrieb', d: 'Docker, CI/CD, Azure DevOps' },
    ],
  },
  projects: { title: 'Projekte', empty: 'Hier erscheinen demnächst ausgewählte Arbeiten.' },
  contact: { title: 'Kontakt', text: 'Für Anfragen und Projekte schreib mir:', mail: 'd.reuther@it-reuther.de', copy: 'Adresse kopieren', copied: 'Kopiert' }, // TODO: Adresse prüfen
  footer: { legal: 'Impressum', privacy: 'Datenschutz' },
}

const en: typeof de = {
  nav: { about: 'Profile', cv: 'Background', services: 'Services', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
  hero: {
    name: 'Daniel Reuther',
    lead: 'Software developer with about five years of experience. I build applications, connect systems and make sure they keep running.',
    cta: 'Get in touch',
  },
  about: {
    title: 'Profile',
    text: 'After training as an application developer, I have mostly built, maintained and modernised enterprise applications with Java and Spring Boot. Right now I am working my way into platform engineering and agentic development.',
  },
  cv: {
    title: 'Background',
    items: [
      { t: 'Training', d: 'Certified IT specialist, application development' },
      { t: 'Experience', d: 'About five years of Java and Spring Boot: web applications, interfaces, databases.' },
      { t: 'Currently', d: 'Platform engineering, containers and automated pipelines.' },
    ],
  },
  services: {
    title: 'Services',
    items: [
      { t: 'Software development', d: 'Web applications and backends with Java, Spring Boot and React.' },
      { t: 'Interfaces and integration', d: 'Connecting systems cleanly, from database to API.' },
      { t: 'Modernisation', d: 'Bringing existing applications up to date, step by step.' },
      { t: 'IT support', d: 'PC maintenance and help with everyday IT problems.' },
    ],
  },
  skills: {
    title: 'Skills',
    items: [
      { t: 'Development', d: 'Java, Spring Boot, TypeScript, React, SQL' },
      { t: 'Data and security', d: 'Oracle, PostgreSQL, Keycloak, OIDC' },
      { t: 'Operations', d: 'Docker, CI/CD, Azure DevOps' },
    ],
  },
  projects: { title: 'Projects', empty: 'Selected work will appear here soon.' },
  contact: { title: 'Contact', text: 'For enquiries and projects, write to me:', mail: 'd.reuther@it-reuther.de', copy: 'Copy address', copied: 'Copied' },
  footer: { legal: 'Legal notice', privacy: 'Privacy' },
}

export type Lang = 'de' | 'en'
export const copy: Record<Lang, typeof de> = { de, en }
