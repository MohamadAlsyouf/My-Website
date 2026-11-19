import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'
import { heroRoles } from '../../data/content'
import useSceneActivity from '../../hooks/useSceneActivity'

const longestRole = heroRoles.reduce((longest, role) =>
  role.length > longest.length ? role : longest,
)

export default function RotatingRole() {
  const label = useRef(null)
  const [index, setIndex] = useState(0)
  const { reducedMotion } = useTheme()
  useSceneActivity(label)

  useEffect(() => {
    if (reducedMotion) return

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const timer = window.setInterval(() => {
      if (
        !motionPreference.matches &&
        label.current?.dataset.active === 'true'
      ) {
        setIndex((current) => (current + 1) % heroRoles.length)
      }
    }, 2800)

    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <span className="mono hero-role" ref={label} data-active="false">
      <span className="tiny-cross" aria-hidden="true">
        ✳
      </span>
      <span className="sr-only">{heroRoles.join(', ')}</span>
      <span className="hero-role-words" aria-hidden="true">
        <span className="hero-role-sizer">{longestRole}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            className="hero-role-word"
            key={index}
            initial={reducedMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {heroRoles[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  )
}
