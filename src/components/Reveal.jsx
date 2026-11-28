import { motion, useReducedMotion } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, y: 36, clipPath: 'inset(12% 0 12% 0)' },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    clipPath: 'inset(0% 0 0% 0)',
    transition: {
      duration: 0.7,
      delay: i * 0.07,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export function Reveal({ children, className = '', delay = 0, as = 'div', ...props }) {
  const reduced = useReducedMotion()
  const Tag = motion[as] || motion.div
  if (reduced) {
    const Static = as === 'div' ? 'div' : as
    return (
      <Static className={className} {...props}>
        {children}
      </Static>
    )
  }
  return (
    <Tag
      className={className}
      custom={delay}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -6% 0px' }}
      {...props}
    >
      {children}
    </Tag>
  )
}

export function Stagger({ children, className = '' }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.09 } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      {children}
    </motion.div>
  )
}
