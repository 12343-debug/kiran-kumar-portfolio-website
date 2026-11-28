import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, profile, RESUME_URL } from '../data/content'

export default function Nav({ progress }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['top', ...nav.map((n) => n.id)]
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const seen = {}
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          seen[e.target.id] = e.isIntersecting
        })
        let current = ''
        ids.forEach((id) => {
          if (seen[id]) current = id
        })
        setActive(current && current !== 'top' ? current : '')
      },
      { rootMargin: '-42% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <a className="brand" href="#top" aria-label={`${profile.name}, top`}>
            <span className="brand__mark" aria-hidden="true" />
            Kiran
          </a>
          <ul className="nav__links">
            {nav.map((item) => (
              <li key={item.id}>
                <a className={active === item.id ? 'on' : ''} href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="nav__resume" href="#contact">
            Let&apos;s Talk
          </a>
          <button
            className={`hamb ${open ? 'open' : ''}`}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mob"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {nav.map((item, i) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 + i * 0.04 }}
              >
                {item.label}
              </motion.a>
            ))}
            <div className="mob__cta">
              <a className="btn btn--signal" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
              <a className="btn" href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
