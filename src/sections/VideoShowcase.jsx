import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Play, X } from 'lucide-react'
import Container from '../components/Container'
import ImageWithFallback, { MediaPlaceholder } from '../components/ImageWithFallback'
import { videoCategories, videoContent, videos } from '../data/videos'

function getVideoSource(video) {
  if (typeof video.localSrc === 'string' && /^\/videos\/[a-zA-Z0-9_./-]+\.mp4$/.test(video.localSrc)) {
    return { localSrc: video.localSrc }
  }

  if (!video.videoUrl || !video.platform) return null

  try {
    const url = new URL(video.videoUrl)
    if (url.protocol !== 'https:') return null

    const platform = video.platform.toLowerCase()
    const hostname = url.hostname.toLowerCase()

    if (
      platform === 'youtube'
      && ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtu.be'].includes(hostname)
    ) {
      const videoId = hostname.endsWith('youtu.be')
        ? url.pathname.split('/').filter(Boolean)[0]
        : url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]

      if (!videoId || !/^[\w-]{11}$/.test(videoId)) return null

      const embedUrl = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`)
      embedUrl.searchParams.set('rel', '0')
      return {
        embedUrl: embedUrl.toString(),
        externalUrl: `https://www.youtube.com/watch?v=${videoId}`,
        platformLabel: 'YouTube',
      }
    }

    if (
      platform === 'vimeo'
      && ['vimeo.com', 'www.vimeo.com', 'player.vimeo.com'].includes(hostname)
    ) {
      const match = url.pathname.match(/^\/(?:video\/)?(\d+)\/?$/)
      const videoId = match?.[1]
      const privacyHash = url.searchParams.get('h')
      if (!videoId || (privacyHash && !/^[\da-f]+$/i.test(privacyHash))) return null

      const embedUrl = new URL(`https://player.vimeo.com/video/${videoId}`)
      if (privacyHash) embedUrl.searchParams.set('h', privacyHash)
      return {
        embedUrl: embedUrl.toString(),
        externalUrl: `https://vimeo.com/${videoId}${privacyHash ? `?h=${privacyHash}` : ''}`,
        platformLabel: 'Vimeo',
      }
    }
  } catch {
    return null
  }

  return null
}

function VideoEmptyState() {
  return (
    <div className="videos-empty" aria-live="polite">
      <div className="videos-empty-reel" aria-hidden="true">
        <span className="videos-empty-reel-frame">
          <Play size={24} strokeWidth={1} />
        </span>
        <span className="videos-empty-orbit videos-empty-orbit-one" />
        <span className="videos-empty-orbit videos-empty-orbit-two" />
        <span className="videos-empty-rule" />
      </div>
      <div className="videos-empty-copy">
        <p className="videos-empty-kicker">A collection in motion</p>
        <h3>{videoContent.emptyHeading}</h3>
        <p>{videoContent.emptyDescription}</p>
        <span className="videos-empty-note">Film studies · To be featured</span>
      </div>
    </div>
  )
}

function VideoPlayerModal({ video, onClose, reducedMotion }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const source = useMemo(() => getVideoSource(video), [video])

  useEffect(() => {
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
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], iframe, video[controls]',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const current = document.activeElement

      if (event.shiftKey && (current === first || !dialogRef.current.contains(current))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (current === last || !dialogRef.current.contains(current))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        className="videos-player-backdrop"
        initial={{ opacity: reducedMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: reducedMotion ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.2 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <motion.section
          ref={dialogRef}
          className="videos-player-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="videos-player-title"
          aria-describedby={video.description ? 'videos-player-description' : undefined}
          initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 8 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
        >
          <div className="videos-player-toolbar">
            <div className="videos-player-title-copy">
              <span className="videos-player-category">{video.category}</span>
              <h2 id="videos-player-title">{video.title}</h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="videos-player-close"
              aria-label="Close video player"
              onClick={onClose}
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {source?.localSrc ? (
            <div className="videos-player-frame">
              <video controls playsInline preload="metadata" poster={video.thumbnail || undefined}>
                <source src={source.localSrc} type="video/mp4" />
                Your browser does not support HTML video.
              </video>
            </div>
          ) : source ? (
            <div className="videos-player-frame">
              <iframe
                src={source.embedUrl}
                title={`${video.title} — ${source.platformLabel} video`}
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="videos-player-unavailable" role="status">
              <Play size={24} strokeWidth={1} aria-hidden="true" />
              <p>This video cannot be embedded with the supplied link.</p>
            </div>
          )}

          <div className="videos-player-caption">
            {video.description && (
              <p id="videos-player-description">{video.description}</p>
            )}
            {source && !source.localSrc && (
              <a href={source.externalUrl} target="_blank" rel="noopener noreferrer">
                Open on {source.platformLabel}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}

function VideoEntry({ video, index, featured, onPlay, reducedMotion }) {
  const thumbnailFallback = (
    <MediaPlaceholder
      label="Video still to be added"
      accent="rgba(121,45,57,0.2)"
      secondaryAccent="rgba(167,123,85,0.12)"
    />
  )

  return (
    <motion.article
      layout
      className={`videos-entry${featured ? ' videos-entry-featured' : ''}`}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
    >
      <button
        type="button"
        className="videos-entry-button"
        onClick={() => onPlay(video)}
        aria-label={`Play ${video.title}`}
      >
        <span className="videos-entry-media">
          <ImageWithFallback
            src={video.thumbnail}
            alt={video.thumbnailAlt || ''}
            fallbackLabel={`${video.title} video still unavailable`}
            fallback={thumbnailFallback}
          />
          <span className="videos-entry-play" aria-hidden="true">
            <Play size={featured ? 22 : 18} fill="currentColor" strokeWidth={1.5} />
          </span>
          <span className="videos-entry-index" aria-hidden="true">
            {String(video.displayOrder ?? index + 1).padStart(2, '0')}
          </span>
        </span>
        <span className="videos-entry-caption">
          <span className="videos-entry-caption-copy">
            <span className="videos-entry-category">{video.category}</span>
            <span className="videos-entry-title">{video.title}</span>
            {video.description && (
              <span className="videos-entry-description">{video.description}</span>
            )}
          </span>
          <ArrowUpRight className="videos-entry-open" size={19} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </button>
    </motion.article>
  )
}

export default function VideoShowcase() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedVideo, setSelectedVideo] = useState(null)
  const prefersReducedMotion = useReducedMotion()
  const closePlayer = useCallback(() => setSelectedVideo(null), [])

  const orderedVideos = useMemo(
    () => [...videos].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    [],
  )
  const categories = useMemo(() => {
    const availableCategories = new Set(orderedVideos.map((video) => video.category).filter(Boolean))
    return [
      'All',
      ...videoCategories.filter((category) => availableCategories.has(category)),
      ...[...availableCategories].filter((category) => !videoCategories.includes(category)),
    ]
  }, [orderedVideos])
  const visibleVideos = activeCategory === 'All'
    ? orderedVideos
    : orderedVideos.filter((video) => video.category === activeCategory)
  const featuredVideo = visibleVideos.find((video) => video.featured) || visibleVideos[0]
  const supportingVideos = visibleVideos.filter((video) => video.id !== featuredVideo?.id)

  return (
    <section id="videos" className="videos-section" aria-labelledby="videos-heading">
      <Container>
        <div className="videos-inner">
          <header className="videos-heading">
            <div className="videos-heading-copy">
              <p className="videos-eyebrow">{videoContent.eyebrow}</p>
              <h2 id="videos-heading">{videoContent.heading}</h2>
              <span className="videos-divider" aria-hidden="true" />
              <p className="videos-intro">{videoContent.description}</p>
            </div>
            <span className="videos-heading-index" aria-hidden="true">FILM / MOVEMENT</span>
          </header>

          {orderedVideos.length > 0 ? (
            <>
              <div className="videos-feature-band">
                <span>Selected films</span>
                <span>{String(visibleVideos.length).padStart(2, '0')} / {String(orderedVideos.length).padStart(2, '0')}</span>
              </div>

              {categories.length > 1 && (
                <div className="videos-filters" role="group" aria-label="Filter videos by category">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      className={`videos-filter${activeCategory === category ? ' is-active' : ''}`}
                      aria-pressed={activeCategory === category}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                      {category === 'All' && <span>{orderedVideos.length}</span>}
                    </button>
                  ))}
                </div>
              )}

              <div className="videos-editorial-grid">
                {featuredVideo && (
                  <VideoEntry
                    video={featuredVideo}
                    index={visibleVideos.indexOf(featuredVideo)}
                    featured
                    onPlay={setSelectedVideo}
                    reducedMotion={prefersReducedMotion}
                  />
                )}
                {supportingVideos.length > 0 && (
                  <div className="videos-supporting">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {supportingVideos.map((video) => (
                        <VideoEntry
                          key={video.id}
                          video={video}
                          index={visibleVideos.indexOf(video)}
                          onPlay={setSelectedVideo}
                          reducedMotion={prefersReducedMotion}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </>
          ) : (
            <VideoEmptyState />
          )}
        </div>
      </Container>

      {selectedVideo && (
        <VideoPlayerModal
          video={selectedVideo}
          onClose={closePlayer}
          reducedMotion={prefersReducedMotion}
        />
      )}
    </section>
  )
}
