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
  mobileSrc,
  alt,
  fallback,
  fallbackLabel = 'Photograph to be added',
  loading = 'lazy',
  fetchPriority = 'auto',
  wrapperStyle,
  imageStyle,
  className,
}) {
  const sourceKey = `${src || ''}|${mobileSrc || ''}`
  const [imageState, setImageState] = useState({ sourceKey, failed: false, mobileFailed: false })
  const currentImageState = imageState.sourceKey === sourceKey
    ? imageState
    : { failed: false, mobileFailed: false }
  const hasSource = Boolean(src)
  const hasFailed = hasSource && currentImageState.failed

  function handleImageError(event) {
    const mobileSourceUrl = mobileSrc ? new URL(mobileSrc, document.baseURI).href : null
    if (mobileSourceUrl && event.currentTarget.currentSrc === mobileSourceUrl && !currentImageState.mobileFailed) {
      setImageState({ sourceKey, failed: false, mobileFailed: true })
      return
    }

    setImageState({ sourceKey, failed: true, mobileFailed: currentImageState.mobileFailed })
  }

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
        <picture style={{ display: 'block', width: '100%', height: '100%' }}>
          {mobileSrc && !currentImageState.mobileFailed && (
            <source media="(max-width: 767px)" srcSet={mobileSrc} />
          )}
          <img
            src={src}
            alt={alt}
            loading={loading}
            decoding="async"
            fetchPriority={fetchPriority}
            onError={handleImageError}
            className={className}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              ...imageStyle,
            }}
          />
        </picture>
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
