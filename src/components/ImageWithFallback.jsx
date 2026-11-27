import { useState } from 'react'

export function MediaPlaceholder({
  label = 'Photograph to be added',
  accent = 'rgba(121,45,57,0.22)',
  secondaryAccent = 'rgba(167,123,85,0.12)',
}) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: `
          radial-gradient(ellipse 70% 65% at 55% 40%, ${accent} 0%, transparent 68%),
          radial-gradient(ellipse 70% 60% at 15% 85%, ${secondaryAccent} 0%, transparent 65%),
          linear-gradient(160deg, #1a1210 0%, #201817 58%, #261a17 100%)
        `,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 'clamp(1rem, 3vw, 1.5rem)',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '1.25rem',
          left: 'clamp(1rem, 3vw, 1.5rem)',
          width: '2rem',
          height: '1px',
          backgroundColor: 'var(--color-gold)',
          opacity: 0.55,
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.58rem',
          fontWeight: 500,
          letterSpacing: '0.16em',
          lineHeight: 1.6,
          textTransform: 'uppercase',
          color: 'rgba(245,240,232,0.62)',
        }}
      >
        {label}
      </span>
    </div>
  )
}

export default function ImageWithFallback({
  src,
  alt,
  fallback,
  fallbackLabel = 'Photograph to be added',
  loading = 'lazy',
  wrapperStyle,
  imageStyle,
  className,
}) {
  const [imageState, setImageState] = useState({ src, failed: false })
  const hasSource = Boolean(src)
  const hasFailed = hasSource && imageState.src === src && imageState.failed

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: 'var(--color-dark)',
        ...wrapperStyle,
      }}
    >
      {hasSource && !hasFailed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setImageState({ src, failed: true })}
          className={className}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            ...imageStyle,
          }}
        />
      ) : (
        <div
          role="img"
          aria-label={fallbackLabel}
          style={{ position: 'absolute', inset: 0 }}
        >
          {fallback ?? <MediaPlaceholder label={fallbackLabel} />}
        </div>
      )}
    </div>
  )
}
