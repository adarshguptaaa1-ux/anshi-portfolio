import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Container from '../components/Container'
import ImageWithFallback, { MediaPlaceholder } from '../components/ImageWithFallback'
import { services } from '../data/services'
import { useScrollReveal } from '../hooks/useScrollReveal'

/* ─── Scroll to contact with service pre-selection ───────── */
function navigateToContact(serviceTitle) {
  sessionStorage.setItem('selectedService', serviceTitle)
  window.dispatchEvent(new Event('contact-service-selected'))
  const el = document.querySelector('#contact')
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top, behavior: 'smooth' })
  } else {
    // Contact section not yet built — scroll to bottom as fallback
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }
}

/* ─── Image placeholder colours per service ──────────────── */
const PLACEHOLDER_ACCENTS = [
  'rgba(121,45,57,0.25)',   // burgundy — wedding
  'rgba(167,123,85,0.2)',   // gold — bollywood
  'rgba(41,35,33,0.4)',     // dark — school
  'rgba(121,45,57,0.18)',   // burgundy — live show
  'rgba(167,123,85,0.15)',  // gold — classes
  'rgba(41,35,33,0.35)',    // dark — music album
  'rgba(121,45,57,0.2)',    // burgundy — movie
]

/* ─── Service card image ──────────────────────────────────── */
function ServiceImage({ service, index }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: 'var(--color-dark)',
      }}
    >
      <ImageWithFallback
        src={service.image}
        alt={service.imageAlt}
        fallbackLabel={`${service.title} photograph to be added`}
        fallback={
          <MediaPlaceholder
            label="Photograph to be added"
            accent={PLACEHOLDER_ACCENTS[index % PLACEHOLDER_ACCENTS.length]}
          />
        }
        className="service-img"
        imageStyle={{
          objectPosition: 'center',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />
    </div>
  )
}

/* ─── Individual service card ─────────────────────────────── */
function ServiceCard({ service, index, featured = false }) {
  const [hovered, setHovered] = useState(false)
  const reduced = useReducedMotion()

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-dark)',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
      }}
      aria-label={`${service.title} — choreography service`}
    >
      {/* Image area */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: featured ? '16 / 10' : '4 / 3',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: !reduced && hovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          <ServiceImage service={service} index={index} />
        </div>

        {/* Dark overlay — lightens on hover */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: hovered
              ? 'linear-gradient(to top, rgba(32,24,23,0.92) 0%, rgba(32,24,23,0.3) 60%, transparent 100%)'
              : 'linear-gradient(to top, rgba(32,24,23,0.85) 0%, rgba(32,24,23,0.2) 55%, transparent 100%)',
            transition: 'background 0.4s ease',
            zIndex: 1,
          }}
        />

        {/* Service number */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1.25rem',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.6rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            color: 'var(--color-gold)',
            zIndex: 2,
            opacity: 0.8,
          }}
        >
          {service.number}
        </span>

        {/* Arrow icon — appears on hover */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1.25rem',
            zIndex: 2,
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translate(0, 0)' : 'translate(4px, -4px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
            color: 'var(--color-gold)',
          }}
        >
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </div>
      </div>

      {/* Card body */}
      <div
        style={{
          padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          flex: 1,
          borderTop: '1px solid rgba(222,215,206,0.07)',
        }}
      >
        {/* Category tag */}
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6rem',
          fontWeight: 600,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(167,123,85,0.7)',
        }}>
          {service.category}
        </span>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            fontSize: featured ? 'clamp(1.3rem, 2.2vw, 1.7rem)' : 'clamp(1.1rem, 1.8vw, 1.4rem)',
            lineHeight: 1.15,
            color: hovered ? 'var(--color-ivory)' : 'rgba(245,240,232,0.9)',
            transition: 'color 0.25s ease',
            letterSpacing: '-0.01em',
          }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.82rem',
          fontWeight: 400,
          lineHeight: 1.7,
          color: 'rgba(245,240,232,0.5)',
          flex: 1,
        }}>
          {service.description}
        </p>

        {/* Details list — visible on featured cards */}
        {featured && (
          <ul
            role="list"
            style={{
              listStyle: 'none',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem 1rem',
              marginTop: '0.25rem',
            }}
          >
            {service.details.map((detail) => (
              <li
                key={detail}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  fontWeight: 400,
                  color: 'rgba(245,240,232,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <span aria-hidden="true" style={{ color: 'var(--color-gold)', fontSize: '0.5rem' }}>◆</span>
                {detail}
              </li>
            ))}
          </ul>
        )}

        {/* Inquiry action */}
        <button
          onClick={() => navigateToContact(service.title)}
          aria-label={`Enquire about ${service.title}`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: hovered ? 'var(--color-gold)' : 'rgba(245,240,232,0.4)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            marginTop: '0.25rem',
            transition: 'color 0.25s ease',
            alignSelf: 'flex-start',
            minHeight: '44px',
          }}
        >
          Enquire about this service
          <ArrowUpRight size={12} strokeWidth={2} />
        </button>
      </div>
    </article>
  )
}

/* ─── Section header ──────────────────────────────────────── */
function ServicesHeader({ inView, reduced }) {
  return (
    <div style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)', maxWidth: '640px' }}>
      <motion.span
        variants={reduced ? {} : { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6 } } }}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{
          display: 'block',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.68rem',
          fontWeight: 600,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--color-gold)',
          marginBottom: '1.25rem',
        }}
      >
        What I Do
      </motion.span>

      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
          fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
          lineHeight: 1.0,
          letterSpacing: '-0.015em',
          color: 'var(--color-ivory)',
          marginBottom: '1.5rem',
        }}
      >
        <motion.span
          variants={reduced ? {} : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] } } }}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ display: 'block' }}
        >
          Choreography
        </motion.span>
        <motion.span
          variants={reduced ? {} : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.22, ease: [0.25, 0.46, 0.45, 0.94] } } }}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'block',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(245,240,232,0.5)',
          }}
        >
          for Every Story
        </motion.span>
      </h2>

      <motion.div
        variants={reduced ? {} : { hidden: { scaleX: 0, originX: 0 }, visible: { scaleX: 1, originX: 0, transition: { duration: 0.55, delay: 0.3 } } }}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{ width: '48px', height: '1px', backgroundColor: 'var(--color-gold)', marginBottom: '1.5rem' }}
      />

      <motion.p
        variants={reduced ? {} : { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.7, delay: 0.38 } } }}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.875rem, 1.3vw, 0.95rem)',
          fontWeight: 400,
          lineHeight: 1.75,
          color: 'rgba(245,240,232,0.55)',
          maxWidth: '52ch',
        }}
      >
        Based in Bhopal, Madhya Pradesh, Anshi offers wedding and Sangeet, Bollywood, school, live show, personal class, music album and movie song choreography. Enquiries from nearby cities are welcome.
      </motion.p>
    </div>
  )
}

/* ─── Main Services component ─────────────────────────────── */
export default function Services() {
  const reduced = useReducedMotion()
  const [headerRef, headerInView] = useScrollReveal({ threshold: 0.1 })
  const [gridRef,   gridInView]   = useScrollReveal({ threshold: 0.05 })

  // Layout: [2 featured] [3 medium] [2 medium]
  const featured = services.slice(0, 2)
  const row2     = services.slice(2, 5)
  const row3     = services.slice(5, 7)

  const cardVariants = (i) => ({
    hidden:  { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 },
    },
  })

  return (
    <section
      id="services"
      aria-label="Choreography Services"
      style={{ backgroundColor: 'var(--color-dark)', overflow: 'hidden' }}
    >
      <Container>
        <div style={{
          paddingTop: 'clamp(4rem, 10vh, 7.5rem)',
          paddingBottom: 'clamp(4rem, 10vh, 7.5rem)',
        }}>

          {/* Header */}
          <div ref={headerRef}>
            <ServicesHeader inView={headerInView} reduced={reduced} />
          </div>

          {/* Grid */}
          <div ref={gridRef}>

            {/* Row 1 — 2 featured cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
                gap: '1px',
                marginBottom: '1px',
                backgroundColor: 'rgba(222,215,206,0.06)',
              }}
            >
              {featured.map((service, i) => (
                <motion.div
                  key={service.id}
                  variants={reduced ? {} : cardVariants(i)}
                  initial="hidden"
                  animate={gridInView ? 'visible' : 'hidden'}
                >
                  <ServiceCard service={service} index={i} featured />
                </motion.div>
              ))}
            </div>

            {/* Row 2 — 3 medium cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '1px',
                marginBottom: '1px',
                backgroundColor: 'rgba(222,215,206,0.06)',
              }}
            >
              {row2.map((service, i) => (
                <motion.div
                  key={service.id}
                  variants={reduced ? {} : cardVariants(i + 2)}
                  initial="hidden"
                  animate={gridInView ? 'visible' : 'hidden'}
                >
                  <ServiceCard service={service} index={i + 2} />
                </motion.div>
              ))}
            </div>

            {/* Row 3 — 2 cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
                gap: '1px',
                backgroundColor: 'rgba(222,215,206,0.06)',
              }}
            >
              {row3.map((service, i) => (
                <motion.div
                  key={service.id}
                  variants={reduced ? {} : cardVariants(i + 5)}
                  initial="hidden"
                  animate={gridInView ? 'visible' : 'hidden'}
                >
                  <ServiceCard service={service} index={i + 5} />
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </Container>

      {/* Section transition */}
      <div aria-hidden="true" style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(167,123,85,0.2), transparent)',
      }} />
    </section>
  )
}
