import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import ImageWithFallback, { MediaPlaceholder } from './ImageWithFallback'

/* ─── Per-style placeholder accent colours ────────────────── */
const ACCENTS = {
  bollywood:     'rgba(167,123,85,0.28)',
  western:       'rgba(245,240,232,0.08)',
  'semi-classical': 'rgba(121,45,57,0.28)',
  'hip-hop':     'rgba(41,35,33,0.55)',
  waacking:      'rgba(121,45,57,0.2)',
}

const ACCENT_SECONDARY = {
  bollywood:     'rgba(121,45,57,0.15)',
  western:       'rgba(167,123,85,0.1)',
  'semi-classical': 'rgba(167,123,85,0.12)',
  'hip-hop':     'rgba(167,123,85,0.08)',
  waacking:      'rgba(167,123,85,0.18)',
}

/* ─── Aspect ratios per size variant ──────────────────────── */
const ASPECT = {
  large:  '3 / 4',
  wide:   '16 / 9',
  tall:   '2 / 3',
  square: '1 / 1',
}

export default function DanceStyleCard({ style, size = 'square', showDescription = true }) {
  const [hovered, setHovered] = useState(false)
  const reduced = useReducedMotion()

  const accent   = ACCENTS[style.id]          ?? 'rgba(167,123,85,0.2)'
  const accent2  = ACCENT_SECONDARY[style.id] ?? 'rgba(121,45,57,0.1)'
  const aspect   = ASPECT[size]               ?? ASPECT.square

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${style.title} — dance style`}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: aspect,
        overflow: 'hidden',
        backgroundColor: 'var(--color-dark)',
        display: 'block',
      }}
    >
      {/* ── Background image or placeholder ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: !reduced && hovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform',
        }}
      >
        <ImageWithFallback
          src={style.image}
          alt={style.imageAlt}
          fallbackLabel={`${style.title} dance photograph to be added`}
          fallback={
            <MediaPlaceholder
              label="Photograph to be added"
              accent={accent}
              secondaryAccent={accent2}
            />
          }
          imageStyle={{ objectPosition: 'center top' }}
        />
      </div>

      {/* ── Gradient overlays ── */}
      {/* Base overlay — always present for text readability */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(32,24,23,0.95) 0%, rgba(32,24,23,0.45) 45%, rgba(32,24,23,0.1) 100%)',
          transition: 'opacity 0.4s ease',
          opacity: hovered ? 0.85 : 1,
          zIndex: 1,
        }}
      />
      {/* Hover reveal — subtle top vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(32,24,23,0.4) 0%, transparent 40%)',
          zIndex: 1,
        }}
      />

      {/* ── Number — top left ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 'clamp(1rem, 2.5vw, 1.5rem)',
          left: 'clamp(1rem, 2.5vw, 1.5rem)',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.58rem',
            fontWeight: 600,
            letterSpacing: '0.22em',
            color: 'var(--color-gold)',
            opacity: 0.9,
          }}
        >
          {style.number}
        </span>
        {/* Short gold tick below number */}
        <span
          style={{
            display: 'block',
            width: '16px',
            height: '1px',
            backgroundColor: 'var(--color-gold)',
            opacity: 0.5,
          }}
        />
      </div>

      {/* ── Content — bottom ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 3,
          padding: 'clamp(1.25rem, 3vw, 2rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          transform: !reduced && hovered ? 'translateY(-4px)' : 'translateY(0)',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Subtitle */}
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.58rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            opacity: hovered ? 1 : 0.75,
            transition: 'opacity 0.3s ease',
          }}
        >
          {style.subtitle}
        </span>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            fontSize: size === 'large' || size === 'wide'
              ? 'clamp(1.6rem, 3vw, 2.4rem)'
              : 'clamp(1.3rem, 2.2vw, 1.8rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            color: 'var(--color-ivory)',
            margin: 0,
          }}
        >
          {style.title}
        </h3>

        {/* Description — shown when prop enabled */}
        {showDescription && (
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.78rem, 1.1vw, 0.85rem)',
              fontWeight: 400,
              lineHeight: 1.65,
              color: 'rgba(245,240,232,0.6)',
              maxWidth: '38ch',
              margin: 0,
              opacity: hovered ? 1 : 0.85,
              transition: 'opacity 0.3s ease',
            }}
          >
            {style.description}
          </p>
        )}

        {/* Gold accent line — expands on hover */}
        <div
          aria-hidden="true"
          style={{
            width: !reduced && hovered ? '40px' : '24px',
            height: '1px',
            backgroundColor: 'var(--color-gold)',
            marginTop: '0.25rem',
            transition: 'width 0.4s ease',
            opacity: 0.7,
          }}
        />
      </div>

      {/* ── Placeholder label ── */}
      {!style.image && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 'clamp(1rem, 2.5vw, 1.5rem)',
            right: 'clamp(1rem, 2.5vw, 1.5rem)',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.52rem',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(167,123,85,0.28)',
            zIndex: 3,
          }}
        >
          Photo — to be added
        </span>
      )}
    </article>
  )
}
