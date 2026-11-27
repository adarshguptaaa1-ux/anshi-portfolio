import { useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { brand, navLinks } from '../data/siteConfig'

export default function MobileMenu({ isOpen, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey && (activeElement === first || !panelRef.current.contains(activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (activeElement === last || !panelRef.current.contains(activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  return (
    <div id="mobile-menu">
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              variants={{
                hidden: { opacity: prefersReducedMotion ? 1 : 0 },
                visible: {
                  opacity: 1,
                  transition: { duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' },
                },
                exit: {
                  opacity: prefersReducedMotion ? 1 : 0,
                  transition: { duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeIn' },
                },
              }}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={onClose}
              aria-hidden="true"
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 110,
                backgroundColor: 'rgba(32,24,23,0.6)',
                backdropFilter: 'blur(4px)',
              }}
            />

            {/* Panel */}
            <motion.div
              key="panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              variants={{
                hidden: { x: prefersReducedMotion ? 0 : '100%' },
                visible: {
                  x: 0,
                  transition: {
                    duration: prefersReducedMotion ? 0 : 0.38,
                    ease: [0.32, 0, 0.18, 1],
                  },
                },
                exit: {
                  x: prefersReducedMotion ? 0 : '100%',
                  transition: {
                    duration: prefersReducedMotion ? 0 : 0.3,
                    ease: [0.32, 0, 0.18, 1],
                  },
                },
              }}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 120,
                width: 'min(320px, 85vw)',
                backgroundColor: 'var(--color-dark)',
                display: 'flex',
                flexDirection: 'column',
                paddingTop: '1.5rem',
                paddingBottom: '2.5rem',
                paddingInline: '2rem',
                borderLeft: '1px solid rgba(167,123,85,0.15)',
              }}
            >
              {/* Header row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    fontWeight: 400,
                    color: 'var(--color-ivory)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {brand.name}
                </span>
                <button
                  ref={closeRef}
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'rgba(245,240,232,0.6)',
                    padding: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '44px',
                    minHeight: '44px',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-gold)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav links */}
              <nav aria-label="Mobile navigation">
                <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column' }}>
                  {navLinks.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        onClick={onClose}
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.6rem',
                          fontWeight: 400,
                          color: 'rgba(245,240,232,0.75)',
                          paddingBlock: '0.65rem',
                          borderBottom: '1px solid rgba(222,215,206,0.07)',
                          transition: 'color 0.2s ease',
                          letterSpacing: '0.01em',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-gold)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.75)')}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Footer descriptor */}
              <div style={{ marginTop: 'auto' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                    opacity: 0.8,
                  }}
                >
                  {brand.title}
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
