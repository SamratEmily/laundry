import { motion as Motion, useScroll, useSpring } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <Motion.div
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C89D46] via-[#E5C170] to-[#C89D46] origin-left z-[60] pointer-events-none"
    />
  )
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}) {
  return (
    <Motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Motion.div>
  )
}

export function StaggerGrid({ children, className = '', stagger = 0.08 }) {
  return (
    <Motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </Motion.div>
  )
}

export function StaggerItem({ children, className = '' }) {
  return (
    <Motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </Motion.div>
  )
}
