import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'

function getVideoEmbedUrl(videoUrl) {
  if (!videoUrl) return null

  let url
  try {
    url = new URL(videoUrl)
  } catch {
    return null
  }

  if (url.protocol !== 'https:') return null

  const host = url.hostname.toLowerCase().replace(/^www\./, '')

  if (host === 'youtu.be') {
    const videoId = url.pathname.split('/').filter(Boolean)[0]
    return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` : null
  }

  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    const parts = url.pathname.split('/').filter(Boolean)
    const videoId = parts[0] === 'embed'
      ? parts[1]
      : parts[0] === 'shorts'
        ? parts[1]
        : url.searchParams.get('v')
    return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` : null
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const videoId = url.pathname.split('/').filter(Boolean).find((part) => /^\d+$/.test(part))
    return videoId ? `https://player.vimeo.com/video/${videoId}` : null
  }

  return null
}

export default function ProjectDetailModal({ project, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const embedUrl = getVideoEmbedUrl(project?.videoUrl)
  const showVideo = Boolean(embedUrl)
  const showImage = project?.image && project.mediaType !== 'video'

  useEffect(() => {
    if (!project) return undefined

    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], iframe[tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(0.75rem, 3vw, 2rem)',
            backgroundColor: 'rgba(15,11,10,0.82)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <motion.section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ y: prefersReducedMotion ? 0 : 18, scale: prefersReducedMotion ? 1 : 0.985 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: prefersReducedMotion ? 0 : 10, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: 'easeOut' }}
            style={{
              position: 'relative',
              width: 'min(880px, 100%)',
              maxHeight: 'min(90svh, 900px)',
              overflowY: 'auto',
              backgroundColor: 'var(--color-dark)',
              border: '1px solid rgba(167,123,85,0.28)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.45)',
            }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                zIndex: 2,
                width: '44px',
                height: '44px',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--color-ivory)',
                background: 'rgba(32,24,23,0.84)',
                border: '1px solid rgba(245,240,232,0.25)',
                cursor: 'pointer',
              }}
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            {showImage && (
              <div style={{ aspectRatio: '16 / 9', backgroundColor: '#120f0e' }}>
                <ImageWithFallback
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackLabel={`${project.title} photograph to be added`}
                />
              </div>
            )}

            {showVideo && (
              <div style={{ aspectRatio: '16 / 9', backgroundColor: '#120f0e' }}>
                <iframe
                  src={embedUrl}
                  title={`${project.title} video`}
                  tabIndex={0}
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  style={{ width: '100%', height: '100%', border: 0 }}
                />
              </div>
            )}

            <div style={{ padding: 'clamp(1.25rem, 5vw, 3rem)' }}>
              <p
                style={{
                  marginBottom: '0.75rem',
                  fontSize: '0.68rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                }}
              >
                {project.category}
                {project.year ? ` · ${project.year}` : ''}
                {project.location ? ` · ${project.location}` : ''}
              </p>
              <h2
                id="project-dialog-title"
                style={{
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 400,
                  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                  lineHeight: 1.05,
                  color: 'var(--color-ivory)',
                }}
              >
                {project.title}
              </h2>
              <p style={{ maxWidth: '60ch', color: 'rgba(245,240,232,0.68)' }}>
                {project.shortDescription}
              </p>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
