import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            className="modal__panel"
            initial={{ y: 60, opacity: 0, scale: 0.94, clipPath: 'inset(8% 4% 8% 4%)' }}
            animate={{ y: 0, opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            <div className="modal__corners" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <button className="modal__close" type="button" aria-label="Close project details" onClick={onClose}>
              ESC // CLOSE
            </button>
            <p className="mono accent">{project.detail.stackLabel}</p>
            <h3 id="project-title">{project.name}</h3>
            <h5>Overview</h5>
            <p>{project.detail.overview}</p>
            <h5>Problem</h5>
            <p>{project.detail.problem}</p>
            <h5>Solution</h5>
            <p>{project.detail.solution}</p>
            <h5>Key Features</h5>
            <ul>
              {project.detail.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h5>Technology Stack</h5>
            <div className="tags">
              {project.detail.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <h5>Challenges</h5>
            <p>{project.detail.challenges}</p>
            <h5>What I Learned</h5>
            <p>{project.detail.learned}</p>
            <h5>Links</h5>
            <div className="actions">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  className={`btn ${i === 0 ? 'btn--signal' : ''} btn--sm`}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
