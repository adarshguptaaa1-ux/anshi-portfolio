import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import ImageWithFallback from '../components/ImageWithFallback'
import { brand, hero } from '../data/siteConfig'

/* ─── Animation variants ──────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay } },
})

const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.65, ease: 'easeOut', delay } },
})

const bgZoom = {
  hidden:  { scale: 1.06 },
  visible: { scale: 1, transition: { duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] } },
}

/* ─── Scroll helper ───────────────────────────────────────── */
function scrollTo(href) {
  if (href === '#') { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
  const el = document.querySelector(href)
  if (el) {
    const offset = 80
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

/* ─── Placeholder visual (shown when no real photo exists) ── */
function HeroPlaceholder() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 70% 80% at 65% 40%, rgba(121,45,57,0.18) 0%, transparent 65%),
          radial-gradient(ellipse 50% 60% at 30% 70%, rgba(167,123,85,0.08) 0%, transparent 60%),
          linear-gradient(160deg, #1a1210 0%, #201817 40%, #2a1a18 70%, #1c1210 100%)
        `,
      }}
    >
      {/* Decorative vertical lines — editorial texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              rgba(167,123,85,0.03) 0px,
              rgba(167,123,85,0.03) 1px,
              transparent 1px,
              transparent 120px
            )
          `,
        }}
      />
      {/* Subtle grain texture via SVG filter */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: 'url(#grain)',
          opacity: 0.04,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          backgroundSize: '200px 200px',
        }}
      />
      {/* Placeholder label — clearly not a real photo */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: '2rem',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6rem',
          fontWeight: 500,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'rgba(167,123,85,0.4)',
        }}
      >
        Hero photograph — to be added
      </div>
    </div>
  )
}

/* ─── Hero image background ───────────────────────────────── */
function HeroBackground({ reducedMotion }) {
  if (hero.type === 'video' && hero.videoSrc) {
    return (
      <>
        {!reducedMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={hero.imageSrc || undefined}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: hero.imagePosition }}
          >
            <source src={hero.videoSrc} type="video/mp4" />
          </video>
        )}
        {/* Fallback image for reduced-motion or video failure */}
        {(reducedMotion || !hero.videoSrc) && hero.imageSrc && (
          <ImageWithFallback
            src={hero.imageSrc}
            alt=""
            fallbackLabel="Hero photograph to be added"
            fallback={<HeroPlaceholder />}
            loading="eager"
            wrapperStyle={{ position: 'absolute', inset: 0 }}
            imageStyle={{ objectPosition: hero.imagePosition }}
          />
        )}
        {!hero.imageSrc && <HeroPlaceholder />}
      </>
    )
  }

  if (hero.type === 'image') {
    return (
      <motion.div
        variants={reducedMotion ? {} : bgZoom}
        initial="hidden"
        animate="visible"
        style={{ position: 'absolute', inset: 0 }}
      >
        <ImageWithFallback
          src={hero.imageSrc}
          alt=""
          fallbackLabel="Hero photograph to be added"
          fallback={<HeroPlaceholder />}
          loading="eager"
          wrapperStyle={{ position: 'absolute', inset: 0 }}
          imageStyle={{ objectPosition: hero.imagePosition }}
        />
      </motion.div>
    )
  }

  // No real image yet — show elegant placeholder
  return (
    <motion.div
      variants={reducedMotion ? {} : bgZoom}
      initial="hidden"
      animate="visible"
      style={{ position: 'absolute', inset: 0 }}
    >
      <HeroPlaceholder />
    </motion.div>
  )
}

/* ─── Scroll indicator ────────────────────────────────────── */
function ScrollIndicator() {
  return (
    <motion.button
      variants={fadeIn(1.6)}
      initial="hidden"
      animate="visible"
      onClick={() => scrollTo('#about')}
      aria-label="Scroll down to explore"
      style={{
        position: 'absolute',
        bottom: 'clamp(1.5rem, 4vh, 2.5rem)',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.6rem',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: 'rgba(245,240,232,0.5)',
        padding: '0.5rem',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.58rem',
          fontWeight: 500,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(245,240,232,0.45)',
        }}
      >
        {hero.scrollLabel}
      </span>
      <motion.span
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          display: 'block',
          width: '1px',
          height: '40px',
          background: 'linear-gradient(to bottom, rgba(167,123,85,0.7), rgba(167,123,85,0))',
        }}
      />
    </motion.button>
  )
}

/* ─── Main Hero component ─────────────────────────────────── */
export default function Hero() {
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef(null)

  const handleCta = (e, href) => {
    e.preventDefault()
    scrollTo(href)
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero — Anshi Gupta, Professional Choreographer"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--color-dark)',
      }}
    >
      {/* Background media */}
      <HeroBackground reducedMotion={reducedMotion} />

      {/* Gradient overlays */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(
              to right,
              rgba(32,24,23,0.88) 0%,
              rgba(32,24,23,0.65) 45%,
              rgba(32,24,23,0.25) 75%,
              rgba(32,24,23,0.15) 100%
            )
          `,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(32,24,23,0.7) 0%, transparent 40%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '180px',
          background: 'linear-gradient(to bottom, rgba(32,24,23,0.5) 0%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 'var(--max-width)',
          marginInline: 'auto',
          paddingInline: 'var(--page-px)',
          paddingTop: '100px',
          paddingBottom: 'clamp(5rem, 12vh, 8rem)',
        }}
      >
        <div style={{ maxWidth: 'min(680px, 100%)' }}>

          {/* Eyebrow */}
          <motion.p
            variants={reducedMotion ? {} : fadeIn(0.3)}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              marginBottom: 'clamp(1rem, 2.5vh, 1.5rem)',
            }}
          >
            {hero.eyebrow}
          </motion.p>

          {/* Main heading — H1 */}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 300,
              lineHeight: 0.92,
              letterSpacing: '-0.01em',
              color: 'var(--color-ivory)',
              marginBottom: 'clamp(1.25rem, 3vh, 2rem)',
              fontSize: 'clamp(4rem, 11vw, 9rem)',
            }}
          >
            <motion.span
              variants={reducedMotion ? {} : fadeUp(0.45)}
              initial="hidden"
              animate="visible"
              style={{ display: 'block' }}
            >
              {brand.nameFirst}
            </motion.span>
            <motion.span
              variants={reducedMotion ? {} : fadeUp(0.6)}
              initial="hidden"
              animate="visible"
              style={{
                display: 'block',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(245,240,232,0.75)',
              }}
            >
              {brand.nameLast}
            </motion.span>
          </h1>

          {/* Tagline */}
          <motion.p
            variants={reducedMotion ? {} : fadeUp(0.78)}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
              fontWeight: 300,
              color: 'rgba(245,240,232,0.8)',
              letterSpacing: '0.02em',
              marginBottom: 'clamp(0.5rem, 1.5vh, 0.75rem)',
            }}
          >
            {brand.tagline}
          </motion.p>

          {/* Roles */}
          <motion.p
            variants={reducedMotion ? {} : fadeIn(0.9)}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.72rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(245,240,232,0.45)',
              marginBottom: 'clamp(1.5rem, 4vh, 2.5rem)',
            }}
          >
            {brand.roles}
          </motion.p>

          {/* Intro sentence */}
          <motion.p
            variants={reducedMotion ? {} : fadeIn(1.0)}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.85rem, 1.4vw, 0.95rem)',
              fontWeight: 400,
              lineHeight: 1.75,
              color: 'rgba(245,240,232,0.55)',
              maxWidth: '46ch',
              marginBottom: 'clamp(2rem, 5vh, 3rem)',
            }}
          >
            {brand.intro}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={reducedMotion ? {} : fadeUp(1.1)}
            initial="hidden"
            animate="visible"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            {/* Primary CTA */}
            <a
              href={hero.ctaPrimary.href}
              onClick={(e) => handleCta(e, hero.ctaPrimary.href)}
              aria-label={hero.ctaPrimary.label}
              className="hero-cta-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-dark)',
                backgroundColor: 'var(--color-ivory)',
                paddingBlock: '0.9rem',
                paddingInline: '2.25rem',
                minHeight: '48px',
                textDecoration: 'none',
                transition: 'background-color 0.25s ease, color 0.25s ease, transform 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'var(--color-gold)'
                e.currentTarget.style.color = 'var(--color-white)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'var(--color-ivory)'
                e.currentTarget.style.color = 'var(--color-dark)'
              }}
            >
              {hero.ctaPrimary.label}
            </a>

            {/* Secondary CTA */}
            <a
              href={hero.ctaSecondary.href}
              onClick={(e) => handleCta(e, hero.ctaSecondary.href)}
              aria-label={hero.ctaSecondary.label}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(245,240,232,0.8)',
                backgroundColor: 'transparent',
                paddingBlock: '0.9rem',
                paddingInline: '2.25rem',
                minHeight: '48px',
                border: '1px solid rgba(245,240,232,0.25)',
                textDecoration: 'none',
                transition: 'border-color 0.25s ease, color 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(167,123,85,0.6)'
                e.currentTarget.style.color = 'var(--color-gold)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(245,240,232,0.25)'
                e.currentTarget.style.color = 'rgba(245,240,232,0.8)'
              }}
            >
              {hero.ctaSecondary.label}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />

      {/* Bottom decorative line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(167,123,85,0.3), transparent)',
        }}
      />
    </section>
  )
}
