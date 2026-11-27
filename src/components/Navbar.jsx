import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Container from './Container'
import MobileMenu from './MobileMenu'
import { brand, navLinks } from '../data/siteConfig'

const SECTION_IDS = ['about', 'services', 'dance-styles', 'portfolio', 'videos', 'testimonials', 'gallery', 'contact']

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [activeHref,  setActiveHref]  = useState('#')

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section tracking
  useEffect(() => {
    const observers = []
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveHref(`#${id}`) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const navBg = scrolled
    ? 'rgba(32,24,23,0.97)'
    : 'transparent'

  return (
    <>
      <motion.header
        role="banner"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: menuOpen ? 130 : 100,
          transition: 'background 0.4s ease, box-shadow 0.4s ease',
          backgroundColor: navBg,
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgba(167,123,85,0.12)' : 'none',
        }}
      >
        <Container>
          <nav
            aria-label="Main navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: scrolled ? '62px' : '80px',
              transition: 'height 0.35s ease',
            }}
          >
            {/* Wordmark */}
            <a
              href="#"
              aria-label="Anshi Gupta — Back to top"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1px',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.3rem',
                  fontWeight: 400,
                  letterSpacing: '0.05em',
                  color: 'var(--color-ivory)',
                  lineHeight: 1,
                  transition: 'color 0.2s ease',
                }}
              >
                {brand.name}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.58rem',
                  fontWeight: 500,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  lineHeight: 1,
                  opacity: scrolled ? 1 : 0.85,
                  transition: 'opacity 0.3s ease',
                }}
              >
                {brand.descriptor}
              </span>
            </a>

            {/* Desktop links */}
            <ul
              role="list"
              style={{
                listStyle: 'none',
                alignItems: 'center',
              }}
              className="navbar-desktop-links hidden md:flex"
            >
              {navLinks.slice(1).map(({ label, href }) => {
                const isActive = activeHref === href
                return (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={isActive ? 'page' : undefined}
                      style={{
                        position: 'relative',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.7rem',
                        fontWeight: 500,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: isActive
                          ? 'var(--color-gold)'
                          : 'rgba(245,240,232,0.7)',
                        transition: 'color 0.2s ease',
                        paddingBottom: '2px',
                      }}
                      onMouseEnter={e => {
                        if (!isActive) e.currentTarget.style.color = 'var(--color-ivory)'
                      }}
                      onMouseLeave={e => {
                        if (!isActive) e.currentTarget.style.color = 'rgba(245,240,232,0.7)'
                      }}
                    >
                      {label}
                      {isActive && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: '-2px',
                            left: 0,
                            right: 0,
                            height: '1px',
                            backgroundColor: 'var(--color-gold)',
                          }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>

            {/* Mobile hamburger */}
            <button
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="navbar-mobile-toggle flex md:hidden"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-ivory)',
                padding: '0.5rem',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: '44px',
                minHeight: '44px',
              }}
            >
              {menuOpen
                ? <X size={22} strokeWidth={1.5} />
                : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </nav>
        </Container>
      </motion.header>

      <MobileMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  )
}
