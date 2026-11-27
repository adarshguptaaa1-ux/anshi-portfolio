import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from '../components/Container'
import ImageWithFallback, { MediaPlaceholder } from '../components/ImageWithFallback'
import { about } from '../data/siteConfig'
import { useScrollReveal } from '../hooks/useScrollReveal'

/* ─── Shared variants ─────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay } },
})

const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: 'easeOut', delay } },
})

const imageReveal = {
  hidden:  { opacity: 0, scale: 1.04 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] } },
}

/* ─── Image / Placeholder ─────────────────────────────────── */
function AboutImage({ inView, reduced }) {
  return (
    <motion.div
      variants={reduced ? {} : imageReveal}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '3 / 4',
        overflow: 'hidden',
        backgroundColor: 'var(--color-dark)',
        flexShrink: 0,
      }}
    >
      <ImageWithFallback
        src={about.image}
        alt={about.imageAlt}
        fallbackLabel="Portrait photograph to be added"
        fallback={
          <MediaPlaceholder
            label="Portrait photograph to be added"
            accent="rgba(121,45,57,0.22)"
            secondaryAccent="rgba(167,123,85,0.1)"
          />
        }
        imageStyle={{ objectPosition: 'center top' }}
      />

      {/* Gold corner accent */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '48px',
        height: '48px',
        borderBottom: '2px solid var(--color-gold)',
        borderLeft: '2px solid var(--color-gold)',
        opacity: 0.6,
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '48px',
        height: '48px',
        borderTop: '2px solid var(--color-gold)',
        borderRight: '2px solid var(--color-gold)',
        opacity: 0.6,
      }} />
    </motion.div>
  )
}

/* ─── Main About component ────────────────────────────────── */
export default function About() {
  const reduced = useReducedMotion()
  const [sectionRef, sectionInView] = useScrollReveal({ threshold: 0.08 })
  const [textRef,    textInView]    = useScrollReveal({ threshold: 0.1 })

  const handleCta = (e) => {
    e.preventDefault()
    const el = document.querySelector(about.cta.href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section
      id="about"
      aria-label="About Anshi Gupta"
      style={{ backgroundColor: 'var(--color-ivory)', overflow: 'hidden' }}
    >
      <Container>
        <div
          ref={sectionRef}
          style={{
            paddingTop: 'clamp(4rem, 10vh, 7.5rem)',
            paddingBottom: 'clamp(4rem, 10vh, 7.5rem)',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'clamp(3rem, 6vw, 5rem)',
            alignItems: 'start',
          }}
          className="about-grid"
        >
          {/* ── Left: Image column ── */}
          <div style={{ position: 'relative' }}>
            {/* Decorative number */}
            <motion.span
              variants={reduced ? {} : fadeIn(0.1)}
              initial="hidden"
              animate={sectionInView ? 'visible' : 'hidden'}
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-1.5rem',
                left: '-0.5rem',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(5rem, 12vw, 9rem)',
                fontWeight: 300,
                lineHeight: 1,
                color: 'rgba(167,123,85,0.07)',
                userSelect: 'none',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            >
              01
            </motion.span>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <AboutImage inView={sectionInView} reduced={reduced} />
            </div>
          </div>

          {/* ── Right: Text column ── */}
          <div ref={textRef} style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>

            {/* Eyebrow */}
            <motion.span
              variants={reduced ? {} : fadeIn(0.15)}
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '1.25rem',
                display: 'block',
              }}
            >
              {about.eyebrow}
            </motion.span>

            {/* Main heading */}
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                lineHeight: 1.0,
                letterSpacing: '-0.01em',
                color: 'var(--color-text)',
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                marginBottom: '2rem',
              }}
            >
              <motion.span
                variants={reduced ? {} : fadeUp(0.2)}
                initial="hidden"
                animate={textInView ? 'visible' : 'hidden'}
                style={{ display: 'block' }}
              >
                {about.headingLine1}
              </motion.span>
              <motion.span
                variants={reduced ? {} : fadeUp(0.32)}
                initial="hidden"
                animate={textInView ? 'visible' : 'hidden'}
                style={{
                  display: 'block',
                  color: 'transparent',
                  WebkitTextStroke: '1px var(--color-text)',
                  opacity: 0.55,
                }}
              >
                {about.headingLine2}
              </motion.span>
            </h2>

            {/* Gold divider */}
            <motion.span
              variants={reduced ? {} : { hidden: { scaleX: 0, originX: 0 }, visible: { scaleX: 1, originX: 0, transition: { duration: 0.6, delay: 0.38, ease: 'easeOut' } } }}
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
              style={{
                display: 'block',
                width: '48px',
                height: '1px',
                backgroundColor: 'var(--color-gold)',
                marginBottom: '2rem',
              }}
            />

            {/* Pull quote */}
            <motion.blockquote
              variants={reduced ? {} : fadeIn(0.42)}
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                fontWeight: 300,
                lineHeight: 1.55,
                color: 'var(--color-text)',
                borderLeft: '2px solid var(--color-gold)',
                paddingLeft: '1.25rem',
                marginBottom: '1.75rem',
                margin: '0 0 1.75rem 0',
              }}
            >
              &ldquo;{about.pullQuote}&rdquo;
            </motion.blockquote>

            {/* Bio paragraphs */}
            {[about.bio, about.para2, about.para3].map((text, i) => (
              <motion.p
                key={i}
                variants={reduced ? {} : fadeIn(0.5 + i * 0.1)}
                initial="hidden"
                animate={textInView ? 'visible' : 'hidden'}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.875rem, 1.3vw, 0.95rem)',
                  fontWeight: 400,
                  lineHeight: 1.8,
                  color: 'var(--color-text-muted)',
                  marginBottom: i < 2 ? '1rem' : '2.25rem',
                }}
              >
                {text}
              </motion.p>
            ))}

            {/* CTA */}
            <motion.div
              variants={reduced ? {} : fadeUp(0.75)}
              initial="hidden"
              animate={textInView ? 'visible' : 'hidden'}
            >
              <a
                href={about.cta.href}
                onClick={handleCta}
                aria-label={about.cta.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text)',
                  textDecoration: 'none',
                  paddingBottom: '2px',
                  borderBottom: '1px solid var(--color-border)',
                  transition: 'color 0.25s ease, border-color 0.25s ease, gap 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--color-gold)'
                  e.currentTarget.style.borderColor = 'var(--color-gold)'
                  e.currentTarget.style.gap = '1rem'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--color-text)'
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.gap = '0.75rem'
                }}
              >
                {about.cta.label}
                <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Section transition — thin gold line */}
      <div aria-hidden="true" style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(167,123,85,0.25), transparent)',
      }} />
    </section>
  )
}
