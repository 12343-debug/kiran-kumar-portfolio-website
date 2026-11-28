import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { ORBIT_COUNT, orbitCards } from './data/orbitCards'
import {
  GMAIL,
  MAIL,
  RESUME_URL,
  about,
  achievements,
  education,
  experience,
  profile,
  projects,
  skills,
} from './data/content'

const OrbitScene = lazy(() => import('./components/OrbitScene'))

const dockItems = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function Panel({ title, onClose, children, showClose = true, onPointerEnter, onPointerLeave }) {
  return (
    <motion.aside
      className="panel"
      initial={{ opacity: 0, x: -18, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -12, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onWheel={(e) => e.stopPropagation()}
    >
      <div className="panel__head">
        <h2>{title}</h2>
        {showClose && (
          <button type="button" className="panel__close" onClick={onClose} aria-label="Close panel">
            ×
          </button>
        )}
      </div>
      <div className="panel__body">{children}</div>
    </motion.aside>
  )
}

export default function App() {
  const reduced = usePrefersReducedMotion()
  const [booting, setBooting] = useState(!reduced)
  const [hoveredId, setHoveredId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)
  const [panel, setPanel] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMode, setOpenMode] = useState(null) // 'hover' | 'dock'
  const hoverTimer = useRef(null)
  const leaveToken = useRef(0)
  const lastOpenedId = useRef(null)
  const overPanel = useRef(false)
  const hoveredIdRef = useRef(null)
  const openModeRef = useRef(null)

  const focusedCard = useMemo(
    () => orbitCards.find((c) => c.id === focusedId) || null,
    [focusedId],
  )
  const hoveredCard = useMemo(
    () => orbitCards.find((c) => c.id === hoveredId) || null,
    [hoveredId],
  )
  const barCard = focusedCard || hoveredCard
  const focusIndex = focusedCard ? orbitCards.findIndex((c) => c.id === focusedCard.id) + 1 : 0

  useEffect(() => {
    if (reduced) {
      setBooting(false)
      return undefined
    }
    const t = setTimeout(() => setBooting(false), 1400)
    return () => clearTimeout(t)
  }, [reduced])

  useEffect(() => {
    document.body.style.overflow = menuOpen || openMode === 'dock' ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, openMode])

  useEffect(
    () => () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current)
    },
    [],
  )

  const resetOrbitView = () => {
    overPanel.current = false
    openModeRef.current = null
    setFocusedId(null)
    setPanel(null)
    setOpenMode(null)
    lastOpenedId.current = null
  }

  const openFromCard = (card, mode = 'hover') => {
    if (!card) return
    lastOpenedId.current = card.id
    openModeRef.current = mode
    setOpenMode(mode)
    setFocusedId(card.id)
    if (card.panel) {
      setPanel(card.panel)
      return
    }
    if (card.href) {
      window.open(card.href, '_blank', 'noopener,noreferrer')
    }
  }

  const scheduleCloseIfIdle = () => {
    if (openModeRef.current === 'dock') return
    const token = (leaveToken.current += 1)
    hoverTimer.current = setTimeout(() => {
      if (leaveToken.current !== token) return
      if (overPanel.current || hoveredIdRef.current) return
      resetOrbitView()
    }, 280)
  }

  const isMobileUi = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 860px)').matches

  const onHoverCard = (id) => {
    hoveredIdRef.current = id
    setHoveredId(id)
    if (hoverTimer.current) clearTimeout(hoverTimer.current)

    // Mobile uses tap-to-open; hover open would fight touch + overlays
    if (isMobileUi()) {
      if (!id) return
      return
    }

    // Cursor left the card — keep open if recruiter moved onto the detail panel to scroll
    if (!id) {
      scheduleCloseIfIdle()
      return
    }

    leaveToken.current += 1
    if (id === lastOpenedId.current && panel) return
    hoverTimer.current = setTimeout(() => {
      const card = orbitCards.find((c) => c.id === id)
      if (card) openFromCard(card, 'hover')
    }, 220)
  }

  const onPanelEnter = () => {
    overPanel.current = true
    leaveToken.current += 1
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
  }

  const onPanelLeave = () => {
    overPanel.current = false
    scheduleCloseIfIdle()
  }

  const onSelectCard = (card) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
    leaveToken.current += 1
    openFromCard(card, isMobileUi() ? 'dock' : 'hover')
  }

  const openDockPanel = (id) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
    leaveToken.current += 1
    overPanel.current = false
    setFocusedId(null)
    openModeRef.current = 'dock'
    setOpenMode('dock')
    setPanel(id)
    setMenuOpen(false)
  }

  const panelPointerProps = {
    onPointerEnter: onPanelEnter,
    onPointerLeave: onPanelLeave,
  }

  const onContact = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = fd.get('n')
    const email = fd.get('e')
    const message = fd.get('m')
    const su = `Portfolio message from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="orbit-app">
      <div className="rainbow-bg" aria-hidden="true">
        <span className="rainbow-bg__wash" />
        <span className="rainbow-bg__beam rainbow-bg__beam--a" />
        <span className="rainbow-bg__beam rainbow-bg__beam--b" />
        <span className="rainbow-bg__beam rainbow-bg__beam--c" />
        <span className="rainbow-bg__orb rainbow-bg__orb--1" />
        <span className="rainbow-bg__orb rainbow-bg__orb--2" />
        <span className="rainbow-bg__orb rainbow-bg__orb--3" />
        <span className="rainbow-bg__orb rainbow-bg__orb--4" />
        <span className="rainbow-bg__sparkles" />
      </div>

      <AnimatePresence>
        {booting && (
          <motion.div
            className="boot"
            key="boot"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
          >
            <div className="boot__orb" />
            <p>Orbit · Portfolio</p>
            <strong>Marri Kiran Kumar</strong>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="orbit-stage">
        <Suspense fallback={<div className="orbit-canvas orbit-canvas--fallback" />}>
          <OrbitScene
            reduced={reduced}
            hoveredId={hoveredId}
            focusedId={focusedId}
            onHover={onHoverCard}
            onSelect={onSelectCard}
            onClearFocus={resetOrbitView}
          />
        </Suspense>
      </div>

      <header className="orbit-top">
        <a className="orbit-brand" href="#top">
          <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Marri Kiran Kumar" />
          <span>Marri Kiran Kumar</span>
        </a>
        <div className="orbit-meta">
          <div>
            <b>Software Developer</b>
            <p>Full-stack MERN · DSA · AI concepts · open to internships</p>
          </div>
          <span className="orbit-count">
            {String(focusIndex).padStart(2, '0')} / {String(ORBIT_COUNT).padStart(2, '0')}
          </span>
        </div>
      </header>

      <div className="orbit-copy">
        <h1>
          <em>Code</em> With
          <br />
          <strong>Gravity</strong>
        </h1>
        <a
          className="avail"
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            openDockPanel('contact')
          }}
        >
          <i /> Available for projects
        </a>
      </div>

      <p className="orbit-blurb">
        From full-stack MERN apps and DSA practice to AI concepts (AI · ML · DL · RAG) and a 3D Noctis visual experience —
        plus real product work at EZWay. I build software that feels clear, practical and thoughtfully engineered.
      </p>

      <AnimatePresence>
        {barCard && openMode === 'hover' && (
          <motion.div
            className="focus-bar"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <div>
              <small>{barCard.tag}</small>
              <strong>{barCard.title}</strong>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className={`dock ${menuOpen ? 'dock--open' : ''}`}>
        <button
          type="button"
          className="dock__plus"
          aria-label="Open menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? '×' : '+'}
        </button>
        <div className="dock__links">
          {dockItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={panel === item.id ? 'on' : ''}
              onClick={() => openDockPanel(item.id)}
            >
              {item.label}
            </button>
          ))}
          <span className="dock__rule" />
          <button type="button" className="dock__talk" onClick={() => openDockPanel('contact')}>
            Let&apos;s Talk
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {panel && (
          <motion.div
            className={`panel-layer ${openMode === 'hover' ? 'panel-layer--hover' : 'panel-layer--dock'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget && openMode === 'dock') resetOrbitView()
            }}
          >
            {panel === 'projects' && (
              <Panel title="Projects" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <p className="lead-p">
                  Full-stack MERN apps plus a 3D AI visual experience — auth, APIs, product flows, and creative web.
                </p>
                <div className="project-grid">
                  {projects.map((p) => (
                    <article key={p.id} className="project-card">
                      <small>{p.detail.stackLabel}</small>
                      <h3>{p.name}</h3>
                      <p>{p.blurb}</p>
                      <ul className="panel-list">
                        {p.points.slice(0, 3).map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {p.tags.slice(0, 4).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="project-card__links">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.label} →
                          </a>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </Panel>
            )}

            {panel === 'about' && (
              <Panel title="About" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <p className="lead-p">{about.copy}</p>
                <div className="call">
                  <b>Open to opportunities</b>
                  <p>{about.callout}</p>
                </div>
                <div className="fact-grid">
                  {about.facts.map(([k, v]) => (
                    <div key={k}>
                      <span>{k}</span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
                <div className="pillar-grid">
                  {about.pillars.map((p) => (
                    <article key={p.title}>
                      <h3>{p.title}</h3>
                      <p>{p.body}</p>
                    </article>
                  ))}
                </div>
              </Panel>
            )}

            {panel === 'skills' && (
              <Panel title="Skills & tools" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <div className="skill-grid">
                  {skills.map((s) => (
                    <article key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                      <div className="tags">
                        {s.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </Panel>
            )}

            {panel === 'experience' && (
              <Panel title="Experience" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <h3 className="exp-title">{experience.introTitle}</h3>
                <p className="lead-p">{experience.introBody}</p>
                <div className="exp-block">
                  <div className="exp-block__top">
                    <div>
                      <b>{experience.company}</b>
                      <p>{experience.role}</p>
                    </div>
                    <span>Development Team</span>
                  </div>
                  <ul>
                    {experience.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </Panel>
            )}

            {panel === 'education' && (
              <Panel title="Education" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <div className="edu-list">
                  {education.map((ed) => (
                    <article key={ed.title}>
                      <h3>{ed.title}</h3>
                      <p>{ed.place}</p>
                      {ed.focus && <p className="muted">{ed.focus}</p>}
                      <span>{ed.years}</span>
                    </article>
                  ))}
                </div>
              </Panel>
            )}

            {panel === 'achievements' && (
              <Panel title="Achievements" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <div className="ach-hero-lite">
                  <b>{achievements.problems}+</b>
                  <span>coding problems solved</span>
                </div>
                <div className="cert-grid">
                  {achievements.certs.map((c) => (
                    <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer">
                      <h3>{c.title}</h3>
                      <p>{c.org}</p>
                      <span>View certificate →</span>
                    </a>
                  ))}
                </div>
                <div className="pillar-grid">
                  {achievements.leadership.map((l) => (
                    <article key={l.title}>
                      <h3>{l.title}</h3>
                      <p>{l.body}</p>
                    </article>
                  ))}
                </div>
              </Panel>
            )}

            {panel === 'contact' && (
              <Panel title="Let's talk" onClose={resetOrbitView} showClose={openMode === 'dock'} {...panelPointerProps}>
                <p className="lead-p">
                  Open to internships and entry-level software roles. If you&apos;re hiring or want to collaborate, I&apos;d
                  love to hear from you.
                </p>
                <div className="contact-layout">
                  <div className="contact-rows">
                    <a href={GMAIL} target="_blank" rel="noopener noreferrer">
                      <small>Email</small>
                      {MAIL}
                    </a>
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                      <small>Resume</small>
                      View on Google Drive
                    </a>
                    <a href={profile.phoneHref}>
                      <small>Phone</small>
                      {profile.phone}
                    </a>
                    <a href="https://www.linkedin.com/in/kiran-kumar-520065311/" target="_blank" rel="noopener noreferrer">
                      <small>LinkedIn</small>
                      kiran-kumar-520065311
                    </a>
                    <a href="https://github.com/12343-debug/" target="_blank" rel="noopener noreferrer">
                      <small>GitHub</small>
                      12343-debug
                    </a>
                  </div>
                  <form className="contact-form" onSubmit={onContact}>
                    <label>
                      Name
                      <input required maxLength={80} name="n" />
                    </label>
                    <label>
                      Email
                      <input required type="email" name="e" />
                    </label>
                    <label>
                      Message
                      <textarea required rows={3} maxLength={2000} name="m" />
                    </label>
                    <button type="submit">Send message</button>
                  </form>
                </div>
              </Panel>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
