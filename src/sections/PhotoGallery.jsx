import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import Container from '../components/Container'
import ImageWithFallback from '../components/ImageWithFallback'
import { gallery, galleryCategories, galleryContent } from '../data/gallery'

function GalleryEmptyState() {
  return (
    <div className="gallery-empty" aria-live="polite">
      <div className="gallery-empty-composition" aria-hidden="true">
        <span className="gallery-empty-frame gallery-empty-frame-back" />
        <span className="gallery-empty-frame gallery-empty-frame-front">
          <ArrowDownLeft size={24} strokeWidth={1} />
        </span>
        <span className="gallery-empty-line" />
      </div>
      <div className="gallery-empty-copy">
        <p className="gallery-empty-kicker">A study in movement</p>
        <h3>{galleryContent.emptyHeading}</h3>
        <p>{galleryContent.emptyDescription}</p>
        <span className="gallery-empty-note">Photographic collection · In the making</span>
      </div>
    </div>
  )
}

function GalleryLightbox({ images, activeIndex, onClose, onMove, reducedMotion }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const isOpen = activeIndex >= 0
  const image = isOpen ? images[activeIndex] : null
  const hasMultiple = images.length > 1

  useEffect(() => {
    if (!isOpen) return undefined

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
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (hasMultiple && event.key === 'ArrowLeft') {
        event.preventDefault()
        onMove(-1)
        return
      }

      if (hasMultiple && event.key === 'ArrowRight') {
        event.preventDefault()
        onMove(1)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll('button:not([disabled])')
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
  }, [hasMultiple, isOpen, onClose, onMove])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          key="gallery-lightbox"
          className="gallery-lightbox"
          initial={{ opacity: reducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: reducedMotion ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <section
            ref={dialogRef}
            className="gallery-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${image.title || image.category} photograph`}
            aria-describedby={image.description ? 'gallery-lightbox-description' : undefined}
          >
            <div className="gallery-lightbox-toolbar">
              <span className="gallery-lightbox-count">
                {String(activeIndex + 1).padStart(2, '0')}
                <span aria-hidden="true"> / </span>
                {String(images.length).padStart(2, '0')}
              </span>
              <button
                ref={closeRef}
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close photograph"
                onClick={onClose}
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="gallery-lightbox-image">
              <ImageWithFallback
                src={image.image}
                alt={image.imageAlt}
                fallbackLabel={`${image.title || image.category} photograph unavailable`}
                loading="eager"
              />
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    className="gallery-lightbox-arrow gallery-lightbox-previous"
                    aria-label="Previous photograph"
                    onClick={() => onMove(-1)}
                  >
                    <ArrowLeft size={20} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    className="gallery-lightbox-arrow gallery-lightbox-next"
                    aria-label="Next photograph"
                    onClick={() => onMove(1)}
                  >
                    <ArrowRight size={20} strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            <div className="gallery-lightbox-caption">
              <div>
                <p className="gallery-item-category">
                  {image.category}
                  {image.year ? ` · ${image.year}` : ''}
                  {image.location ? ` · ${image.location}` : ''}
                </p>
                {image.title && <h3>{image.title}</h3>}
                {image.description && (
                  <p id="gallery-lightbox-description" className="gallery-lightbox-description">
                    {image.description}
                  </p>
                )}
              </div>
              {hasMultiple && (
                <div className="gallery-lightbox-caption-navigation" aria-label="Photograph navigation">
                  <button
                    type="button"
                    className="gallery-lightbox-caption-arrow"
                    aria-label="Previous photograph"
                    onClick={() => onMove(-1)}
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="gallery-lightbox-caption-arrow"
                    aria-label="Next photograph"
                    onClick={() => onMove(1)}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeImageId, setActiveImageId] = useState(null)
  const prefersReducedMotion = useReducedMotion()

  const orderedGallery = useMemo(
    () => [...gallery].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    [],
  )

  const categories = useMemo(
    () => {
      const availableCategories = new Set(orderedGallery.map((image) => image.category).filter(Boolean))
      return [
        'All',
        ...galleryCategories.filter((category) => availableCategories.has(category)),
        ...[...availableCategories].filter((category) => !galleryCategories.includes(category)),
      ]
    },
    [orderedGallery],
  )

  const visibleImages = useMemo(
    () => activeCategory === 'All'
      ? orderedGallery
      : orderedGallery.filter((image) => image.category === activeCategory),
    [activeCategory, orderedGallery],
  )

  const activeIndex = visibleImages.findIndex((image) => image.id === activeImageId)
  const closeLightbox = useCallback(() => setActiveImageId(null), [])
  const moveLightbox = useCallback((direction) => {
    setActiveImageId((currentId) => {
      const currentIndex = visibleImages.findIndex((image) => image.id === currentId)
      if (currentIndex < 0 || !visibleImages.length) return currentId
      const nextIndex = (currentIndex + direction + visibleImages.length) % visibleImages.length
      return visibleImages[nextIndex].id
    })
  }, [visibleImages])

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="gallery-section"
    >
      <Container>
        <div className="gallery-inner">
          <header className="gallery-heading">
            <div className="gallery-heading-copy">
              <p className="gallery-eyebrow">{galleryContent.eyebrow}</p>
              <h2 id="gallery-heading">{galleryContent.heading}</h2>
              <span className="gallery-divider" aria-hidden="true" />
              <p className="gallery-intro">{galleryContent.description}</p>
            </div>
            <span className="gallery-heading-index" aria-hidden="true">
              IMAGE STUDIES
            </span>
          </header>

          {orderedGallery.length > 0 ? (
            <>
              <div className="gallery-filters" role="group" aria-label="Filter photographs by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`gallery-filter${activeCategory === category ? ' is-active' : ''}`}
                    aria-pressed={activeCategory === category}
                    onClick={() => {
                      setActiveCategory(category)
                      setActiveImageId(null)
                    }}
                  >
                    {category}
                    {category === 'All' && (
                      <span className="gallery-filter-count">{orderedGallery.length}</span>
                    )}
                  </button>
                ))}
              </div>

              <motion.div layout className="gallery-grid">
                <AnimatePresence mode="popLayout" initial={false}>
                  {visibleImages.map((image, index) => (
                    <motion.figure
                      layout
                      key={image.id}
                      className={`gallery-item gallery-item-${index % 5}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
                    >
                      <button
                        type="button"
                        className="gallery-item-button"
                        aria-label={`View ${image.title || image.imageAlt}`}
                        onClick={() => setActiveImageId(image.id)}
                      >
                        <span className="gallery-item-media">
                          <ImageWithFallback
                            src={image.image}
                            alt={image.imageAlt}
                            fallbackLabel={`${image.title || image.category} photograph unavailable`}
                          />
                          <span className="gallery-item-open" aria-hidden="true">
                            <ArrowUpRight size={19} strokeWidth={1.5} />
                          </span>
                        </span>
                        <figcaption className="gallery-item-caption">
                          <span className="gallery-item-category">{image.category}</span>
                          {image.title && <span className="gallery-item-title">{image.title}</span>}
                        </figcaption>
                      </button>
                    </motion.figure>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          ) : (
            <GalleryEmptyState />
          )}
        </div>
      </Container>

      <GalleryLightbox
        images={visibleImages}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onMove={moveLightbox}
        reducedMotion={prefersReducedMotion}
      />
    </section>
  )
}
