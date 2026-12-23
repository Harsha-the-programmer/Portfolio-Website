'use client'

import { useState, type CSSProperties, type PointerEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Box,
  BriefcaseBusiness,
  ChevronDown,
  Command,
  FlaskConical,
  Globe2,
  GraduationCap,
  Mail,
  Menu,
  Play,
  Sparkles,
  X,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'PRODUCT / AI',
    title: 'Signal to Story',
    description: 'A small intelligence layer that turns noisy information into clear next steps.',
    tags: ['Next.js', 'AI', 'Product'],
    visual: 'signal',
  },
  {
    number: '02',
    category: 'OPEN SOURCE / DEVTOOLS',
    title: 'Orbit Kit',
    description: 'A thoughtful set of interfaces for building things that feel a little more human.',
    tags: ['TypeScript', 'Design systems', 'DX'],
    visual: 'orbit',
  },
  {
    number: '03',
    category: 'EXPERIMENT / WEB',
    title: 'Night School',
    description: 'An interactive map of ideas, notes, and rabbit holes worth getting lost in.',
    tags: ['React', 'Motion', 'Learning'],
    visual: 'school',
  },
]

const journal = [
  { date: 'FIELD NOTES · 06 MIN', title: 'Build the smallest thing that can teach you something', type: 'Process' },
  { date: 'ON THE INTERNET · 04 MIN', title: 'A good interface is a quiet kind of magic', type: 'Design' },
  { date: 'IN PROGRESS · 08 MIN', title: 'Learning in public, one small experiment at a time', type: 'Learning' },
]

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'The Lab', href: '#lab' },
  { label: 'Journal', href: '#journal' },
]

export default function PortfolioWorld() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [introOpen, setIntroOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [activeLab, setActiveLab] = useState('Interfaces')

  function moveScene(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.setProperty('--pointer-x', `${x * 12}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${y * 10}px`)
  }

  const selectedProject = projects.find((project) => project.title === activeProject)
  const sceneStyle = { '--pointer-x': '0px', '--pointer-y': '0px' } as CSSProperties

  return (
    <main className="portfolio-shell">
      <section className="hero" id="home" onPointerMove={moveScene} style={sceneStyle}>
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-right-art" aria-hidden="true" />
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-vignette" aria-hidden="true" />
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Harsha Kamishetty home">HK</a>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {links.map((link, index) => (
              <a className={index === 0 ? 'nav-active' : ''} href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <a href="#contact" className="nav-more" onClick={() => setMenuOpen(false)}>More <ChevronDown size={12} aria-hidden="true" /></a>
          </nav>
          <a className="connect-link" href="#contact"><span className="connect-orb" />Let&apos;s Connect <ArrowRight size={15} /></a>
          <button className="mobile-menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        <div className="hero-content">
          <div className="eyebrow"><Globe2 size={15} /><span>Ideas <i>·</i> Build <i>·</i> Innovate</span></div>
          <h1><span className="name-first">Harsha</span><br /><span className="name-last">Kamishetty</span></h1>
          <p className="hero-tagline"><span className="tagline-typed">Ideas into <span className="tagline-accent">reality.</span></span><b aria-hidden="true" /></p>
          <p className="hero-description">I explore ideas, build technology and turn<br className="desktop-break" /> possibilities into reality.</p>
          <div className="hero-actions">
            <a href="#about" className="primary-cta">Explore My World <span className="cta-arrow"><ArrowRight size={20} /></span></a>
            <button className="intro-trigger" type="button" onClick={() => setIntroOpen(true)}><span className="play-icon"><Play size={15} fill="currentColor" /></span>Watch Intro</button>
          </div>
        </div>


        <div className="orbit-hud" aria-label="Explore portfolio sections">
          <a href="#projects" className="hud-item"><span className="hud-icon"><Box /></span><span><strong>Projects</strong><small>Builds &amp; Creations</small></span></a>
          <a href="#lab" className="hud-item"><span className="hud-icon"><FlaskConical /></span><span><strong>The Lab</strong><small>Ideas &amp; Ventures</small></span></a>
          <span className="hud-center" aria-hidden="true"><span>✦</span></span>
          <a href="#contact" className="hud-item"><span className="hud-icon"><BriefcaseBusiness /></span><span><strong>Freelance</strong><small>Work With Me</small></span></a>
          <a href="#about" className="hud-item"><span className="hud-icon"><GraduationCap /></span><span><strong>Academics</strong><small>Journey &amp; Achievements</small></span></a>
        </div>

        <div className="hero-footer"><svg className="signal-wave" viewBox="0 0 115 24" aria-hidden="true"><path d="M0 12h23c7 0 8-9 16-9s10 18 18 18 10-18 18-18 10 18 18 18 9-9 16-9h6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg><span>Turning ideas into impact...</span>
          <div className="social-links" aria-label="Social links">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 1024 1024" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)" fill="currentColor" /></svg></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16Z" /></svg></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><X size={16} /></a>
            <a href="mailto:hello@harshakamishetty.com" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
      </section>

      <section className="content-section about-section" id="about">
        <div className="section-orbit orbit-one" aria-hidden="true" /><div className="section-orbit orbit-two" aria-hidden="true" />
        <div className="section-kicker"><span>01 / WHO I AM</span><span className="kicker-line" /></div>
        <div className="about-grid">
          <div><p className="section-overline">A curious mind, building in public.</p><h2>Part builder.<br />Part <span>big-picture</span><br />thinker.</h2></div>
          <div className="about-copy"><p>I&apos;m Harsha — a developer, entrepreneur, student, and creator drawn to the space where technology meets possibility.</p><p>I like taking a question that won&apos;t leave me alone and turning it into something people can actually use. I&apos;m learning, experimenting, and building my way toward a more useful future.</p><a href="#projects" className="text-link">A little of what I make <ArrowDownRight size={16} /></a></div>
        </div>
        <div className="about-traits"><div><span>01</span><strong>Curiosity<br />first</strong></div><div><span>02</span><strong>Build to<br />understand</strong></div><div><span>03</span><strong>Leave things<br />better</strong></div><div className="about-coordinate">LAT 17.3850° N<br />LNG 78.4867° E</div></div>
      </section>

      <section className="content-section projects-section" id="projects">
        <div className="section-kicker"><span>02 / SELECTED WORLDS</span><span className="kicker-line" /><span>01 — 03</span></div>
        <div className="section-heading-row"><div><p className="section-overline">Small ideas. Real momentum.</p><h2>Things I&apos;ve <span>built.</span></h2></div><p className="section-intro">A few worlds I&apos;ve been shaping — part craft, part curiosity, always in progress.</p></div>
        <div className="project-grid">
          {projects.map((project) => (
            <button className="project-card" key={project.number} type="button" onClick={() => setActiveProject(project.title)} aria-label={`View project ${project.title}`}>
              <div className={`project-visual ${project.visual}`} aria-hidden="true"><span className="visual-grid" /><span className="visual-orb" /><span className="visual-ring" /><span className="visual-mark">{project.number}</span><span className="visual-cross">+</span></div>
              <div className="project-meta"><span>{project.category}</span><span>{project.number} / 03</span></div>
              <div className="project-title-row"><h3>{project.title}</h3><span className="project-open"><ArrowUpRight size={17} /></span></div>
              <p>{project.description}</p>
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </button>
          ))}
        </div>
        <a href="#contact" className="all-projects-link">Have a good idea? Let&apos;s make it real <ArrowRight size={16} /></a>
      </section>

      <section className="content-section lab-section" id="lab">
        <div className="lab-backdrop" aria-hidden="true"><span className="lab-glow" /><span className="lab-ring" /><span className="lab-ring ring-back" /><span className="lab-core"><Sparkles /></span></div>
        <div className="section-kicker"><span>03 / THE LAB</span><span className="kicker-line" /><span>ALWAYS IN BETA</span></div>
        <div className="lab-grid">
          <div className="lab-copy"><p className="section-overline">Where curiosity gets its hands dirty.</p><h2>Ideas don&apos;t<br />sit still <span>here.</span></h2><p className="section-intro">The lab is my sandbox for prototypes, tools, and strange little questions. Some become projects. All of them teach me something.</p><a href="#journal" className="text-link">Follow the experiments <ArrowDownRight size={16} /></a></div>
          <div className="lab-console"><div className="console-top"><span><span className="live-dot" /> LIVE EXPERIMENTS</span><span>VOL. 01</span></div><div className="lab-tabs" role="tablist" aria-label="Lab experiment categories">{['Interfaces', 'AI & Tools', 'Just curious'].map((tab) => <button key={tab} type="button" role="tab" aria-selected={activeLab === tab} className={activeLab === tab ? 'selected' : ''} onClick={() => setActiveLab(tab)}>{tab}</button>)}</div><div className="console-experiment"><div className="experiment-icon"><Command /></div><div><span className="experiment-label">CURRENT THREAD / {activeLab.toUpperCase()}</span><h3>{activeLab === 'Interfaces' ? 'How much can a small detail change?' : activeLab === 'AI & Tools' ? 'Can software feel a little more thoughtful?' : 'What if the internet felt like a place again?'}</h3><p>Exploring a question through quick prototypes and happy accidents.</p></div><span className="experiment-state">IN MOTION</span></div><div className="console-foot"><span>LAST UPDATED · JUST NOW</span><span>↗ OPEN NOTEBOOK</span></div></div>
        </div>
      </section>

      <section className="content-section journal-section" id="journal">
        <div className="section-kicker"><span>04 / TRANSMISSIONS</span><span className="kicker-line" /><span>THOUGHTS FROM ORBIT</span></div>
        <div className="section-heading-row"><div><p className="section-overline">Notes from the making of things.</p><h2>The <span>journal.</span></h2></div><a href="#contact" className="text-link journal-archive">All transmissions <ArrowRight size={16} /></a></div>
        <div className="journal-list">{journal.map((entry, index) => <a className="journal-row" href="#contact" key={entry.title}><span className="journal-index">0{index + 1}</span><span className="journal-date">{entry.date}</span><span className="journal-title">{entry.title}</span><span className="journal-type">{entry.type}</span><ArrowUpRight className="journal-arrow" size={18} /></a>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-ambient" aria-hidden="true"><span className="contact-planet" /><span className="contact-ring" /></div>
        <div className="section-kicker"><span>05 / OPEN CHANNEL</span><span className="kicker-line" /><span>EARTH, FOR NOW</span></div>
        <div className="contact-content"><p className="section-overline">Have a question, idea, or a strange little project?</p><h2>Let&apos;s make<br />something <span>matter.</span></h2><a className="primary-cta contact-cta" href="mailto:hello@harshakamishetty.com">Start a conversation <span className="cta-arrow"><ArrowRight size={20} /></span></a><p className="reply-note"><span className="live-dot" /> Usually somewhere online. Always up for a good idea.</p></div>
        <footer className="site-footer"><a className="wordmark" href="#home" aria-label="Back to top">HK</a><span>DESIGNED IN THE IN-BETWEEN · © 2026 HARSHA KAMISHETTY</span><div className="footer-links"><a href="#home">BACK TO TOP <ArrowUpRight size={12} /></a><a href="mailto:hello@harshakamishetty.com">SAY HELLO <Mail size={12} /></a></div></footer>
      </section>

      {introOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setIntroOpen(false) }}><section className="intro-modal" role="dialog" aria-modal="true" aria-labelledby="intro-title"><button className="modal-close" type="button" onClick={() => setIntroOpen(false)} aria-label="Close intro"><X size={18} /></button><div className="intro-visual"><span className="intro-planet" /><span className="intro-orbit" /><span className="intro-signal"><Play size={18} fill="currentColor" /></span></div><p className="section-overline">A NOTE FROM THE BUILDER</p><h2 id="intro-title">Hi, I&apos;m Harsha.</h2><p>I&apos;m here for the big questions, the tiny details, and the joy of making something useful out of both. This little corner of the internet is where that journey takes shape.</p><a href="#about" className="text-link" onClick={() => setIntroOpen(false)}>Get to know me <ArrowRight size={16} /></a></section></div>}

      {selectedProject && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null) }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details"><X size={18} /></button><div className={`project-modal-art ${selectedProject.visual}`}><span className="visual-orb" /><span className="visual-ring" /></div><p className="section-overline">{selectedProject.category} / {selectedProject.number}</p><h2 id="project-modal-title">{selectedProject.title}</h2><p>{selectedProject.description} This project is a frontend concept in progress — a snapshot of the questions and details I&apos;m currently exploring.</p><div className="tag-list">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button type="button" className="text-link modal-dismiss" onClick={() => setActiveProject(null)}>Back to the worlds <ArrowRight size={16} /></button></section></div>}
    </main>
  )
}
