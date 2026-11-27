import { motion, useReducedMotion } from 'framer-motion'
import Container from '../components/Container'
import DanceStyleCard from '../components/DanceStyleCard'
import { danceStyles } from '../data/danceStyles'
import { useScrollReveal } from '../hooks/useScrollReveal'

/* ─── Animation helpers ───────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay } },
})

const fadeIn = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.65, ease: 'easeOut', delay } },
})

const revealCard = (delay = 0) => ({
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94], delay } },
})

/* ─── Section header ──────────────────────────────────────── */
function DanceStylesHeader({ inView, reduced }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        marginBottom: 'clamp(3rem, 6vw, 5rem)',
      }}
    >
      {/* Eyebrow */}
      <motion.span
        variants={reduced ? {} : fadeIn(0)}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.68rem',
          fontWeight: 600,
          letterSpacing: '0.26em',
          textTransform: 'uppercase',
          color: 'var(--color-gold)',
          marginBottom: '1.25rem',
          display: 'block',
        }}
      >
        Movement in Many Forms
      </motion.span>

      {/* Heading */}
      <h2
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
          fontSize: 'clamp(2.4rem, 5vw, 4rem)',
          lineHeight: 1.0,
          letterSpacing: '-0.015em',
          color: 'var(--color-text)',
          marginBottom: '1.5rem',
        }}
      >
        <motion.span
          variants={reduced ? {} : fadeUp(0.1)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ display: 'block' }}
        >
          Five Styles.
        </motion.span>
        <motion.span
          variants={reduced ? {} : fadeUp(0.22)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'block',
            color: 'transparent',
            WebkitTextStroke: '1px var(--color-text)',
            opacity: 0.5,
          }}
        >
          One Passion.
        </motion.span>
      </h2>

      {/* Gold divider */}
      <motion.span
        variants={reduced ? {} : {
          hidden:  { scaleX: 0 },
          visible: { scaleX: 1, transition: { duration: 0.55, delay: 0.3, ease: 'easeOut', originX: 0.5 } },
        }}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{
          display: 'block',
          width: '48px',
          height: '1px',
          backgroundColor: 'var(--color-gold)',
          marginBottom: '1.5rem',
        }}
      />

      {/* Description */}
      <motion.p
        variants={reduced ? {} : fadeIn(0.38)}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(0.875rem, 1.3vw, 0.95rem)',
          fontWeight: 400,
          lineHeight: 1.8,
          color: 'var(--color-text-muted)',
          maxWidth: '56ch',
          margin: '0 auto',
        }}
      >
        From expressive Bollywood performances to contemporary movement and graceful semi-classical
        expression, explore the different styles of dance that bring every performance to life.
      </motion.p>
    </div>
  )
}

/* ─── Main DanceStyles component ──────────────────────────── */
export default function DanceStyles() {
  const reduced = useReducedMotion()
  const [headerRef, headerInView] = useScrollReveal({ threshold: 0.1 })
  const [gridRef,   gridInView]   = useScrollReveal({ threshold: 0.05 })

  // Destructure the 5 styles by position
  const [bollywood, western, semiClassical, hipHop, waacking] = danceStyles

  return (
    <section
      id="dance-styles"
      aria-label="Dance Styles Showcase"
      style={{
        backgroundColor: 'var(--color-ivory)',
        overflow: 'hidden',
      }}
    >
      <Container>
        <div
          style={{
            paddingTop: 'clamp(4rem, 10vh, 7.5rem)',
            paddingBottom: 'clamp(4rem, 10vh, 7.5rem)',
          }}
        >
          {/* Header */}
          <div ref={headerRef}>
            <DanceStylesHeader inView={headerInView} reduced={reduced} />
          </div>

          {/* ── Editorial grid ── */}
          <div ref={gridRef} className="ds-grid">

            {/* ── ROW 1: Bollywood (large) + Western (tall) ── */}
            <div className="ds-row-1">

              {/* Bollywood — large featured */}
              <motion.div
                variants={reduced ? {} : revealCard(0)}
                initial="hidden"
                animate={gridInView ? 'visible' : 'hidden'}
                className="ds-bollywood"
              >
                <DanceStyleCard style={bollywood} size="large" showDescription />
              </motion.div>

              {/* Western — tall complementary */}
              <motion.div
                variants={reduced ? {} : revealCard(0.12)}
                initial="hidden"
                animate={gridInView ? 'visible' : 'hidden'}
                className="ds-western"
              >
                <DanceStyleCard style={western} size="tall" showDescription />
              </motion.div>
            </div>

            {/* ── ROW 2: Semi-Classical (wide) + Hip-Hop + Waacking ── */}
            <div className="ds-row-2">

              {/* Semi-Classical — wide featured */}
              <motion.div
                variants={reduced ? {} : revealCard(0.08)}
                initial="hidden"
                animate={gridInView ? 'visible' : 'hidden'}
                className="ds-semi-classical"
              >
                <DanceStyleCard style={semiClassical} size="wide" showDescription />
              </motion.div>

              {/* Hip-Hop + Waacking stacked */}
              <div className="ds-stack">
                <motion.div
                  variants={reduced ? {} : revealCard(0.18)}
                  initial="hidden"
                  animate={gridInView ? 'visible' : 'hidden'}
                  style={{ flex: 1 }}
                >
                  <DanceStyleCard style={hipHop} size="square" showDescription />
                </motion.div>

                <motion.div
                  variants={reduced ? {} : revealCard(0.28)}
                  initial="hidden"
                  animate={gridInView ? 'visible' : 'hidden'}
                  style={{ flex: 1 }}
                >
                  <DanceStyleCard style={waacking} size="square" showDescription />
                </motion.div>
              </div>
            </div>

          </div>
          {/* end grid */}

        </div>
      </Container>

      {/* Section transition */}
      <div
        aria-hidden="true"
        style={{
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(167,123,85,0.2), transparent)',
        }}
      />
    </section>
  )
}
