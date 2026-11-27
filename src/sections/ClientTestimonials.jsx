import Container from '../components/Container'
import { testimonials } from '../data/videos'

export default function ClientTestimonials() {
  if (!testimonials.length) return null

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <Container>
        <div className="testimonials-inner">
          <header className="videos-heading">
            <div className="videos-heading-copy">
              <p className="videos-eyebrow">Client Reviews</p>
              <h2 id="testimonials-heading">Words That Inspire</h2>
              <span className="videos-divider" aria-hidden="true" />
            </div>
            <span className="videos-heading-index" aria-hidden="true">REAL EXPERIENCES</span>
          </header>

          <div className="testimonials-grid">
            {testimonials.map((review) => (
              <article className="testimonial-video-card" key={review.id}>
                <video
                  className="testimonial-video"
                  controls
                  playsInline
                  preload="none"
                  aria-label={review.title}
                  poster={review.thumbnail}
                  onError={(event) => {
                    event.currentTarget.dataset.loadError = 'true'
                  }}
                  onLoadedData={(event) => {
                    delete event.currentTarget.dataset.loadError
                  }}
                >
                  <source src={review.src} type="video/mp4" />
                  Your browser does not support HTML video.
                </video>
                <p className="testimonial-video-title">{review.title}</p>
                <p className="testimonial-video-description">{review.description}</p>
                <p className="testimonial-video-error" role="status">
                  This video is currently unavailable.
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
