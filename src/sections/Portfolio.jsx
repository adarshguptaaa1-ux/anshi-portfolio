import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import Container from '../components/Container'
import ImageWithFallback, { MediaPlaceholder } from '../components/ImageWithFallback'
import ProjectDetailModal from '../components/ProjectDetailModal'
import { portfolioContent, projects } from '../data/projects'

function ProjectCard({ project, index, onSelect, reducedMotion }) {
  const isFeatured = project.featured || index === 0
  const hasVideo = Boolean(project.videoUrl)

  return (
    <motion.article
      layout
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: reducedMotion ? 0 : 0.35, ease: 'easeOut' }}
      className={`portfolio-project${isFeatured ? ' portfolio-project-featured' : ''}`}
    >
      <button
        type="button"
        className="portfolio-project-button"
        onClick={() => onSelect(project)}
        aria-label={`View ${project.title}, ${project.category}`}
      >
        <div className="portfolio-project-media">
          <ImageWithFallback
            src={project.image}
            alt={project.imageAlt}
            fallbackLabel={`${project.title} photograph to be added`}
            fallback={
              <MediaPlaceholder
                label="Project photograph to be added"
                accent="rgba(121,45,57,0.2)"
                secondaryAccent="rgba(167,123,85,0.12)"
              />
            }
          />
          <span className="portfolio-project-number" aria-hidden="true">
            {String(project.displayOrder ?? index + 1).padStart(2, '0')}
          </span>
          {hasVideo && (
            <span className="portfolio-project-video" aria-label="Video available">
              <Play size={13} fill="currentColor" aria-hidden="true" />
              <span>Film</span>
            </span>
          )}
          <span className="portfolio-project-open" aria-hidden="true">
            <ArrowUpRight size={19} strokeWidth={1.5} />
          </span>
        </div>

        <div className="portfolio-project-copy">
          <span className="portfolio-project-category">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
        </div>
      </button>
    </motion.article>
  )
}

function PortfolioEmptyState() {
  return (
    <div className="portfolio-empty" aria-live="polite">
      <div className="portfolio-empty-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="portfolio-empty-kicker">A space for stories in motion</p>
      <h3>{portfolioContent.emptyHeading}</h3>
      <p className="portfolio-empty-description">{portfolioContent.emptyDescription}</p>
      <span className="portfolio-empty-note">Selected work · Coming soon</span>
    </div>
  )
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const prefersReducedMotion = useReducedMotion()
  const closeProject = useCallback(() => setSelectedProject(null), [])

  const orderedProjects = useMemo(
    () => [...projects].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
    [],
  )

  const categories = useMemo(
    () => ['All', ...new Set(orderedProjects.map((project) => project.category).filter(Boolean))],
    [orderedProjects],
  )

  const visibleProjects = activeCategory === 'All'
    ? orderedProjects
    : orderedProjects.filter((project) => project.category === activeCategory)

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="portfolio-section"
    >
      <Container>
        <div className="portfolio-inner">
          <header className="portfolio-heading">
            <div className="portfolio-heading-copy">
              <p className="portfolio-eyebrow">{portfolioContent.eyebrow}</p>
              <h2 id="portfolio-heading">{portfolioContent.heading}</h2>
              <span className="portfolio-divider" aria-hidden="true" />
              <p className="portfolio-intro">{portfolioContent.description}</p>
            </div>
            <span className="portfolio-heading-index" aria-hidden="true">01 / WORK</span>
          </header>

          {orderedProjects.length > 0 ? (
            <>
              <div className="portfolio-filters" role="group" aria-label="Filter projects by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`portfolio-filter${activeCategory === category ? ' is-active' : ''}`}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    {category === 'All' && (
                      <span className="portfolio-filter-count">{orderedProjects.length}</span>
                    )}
                  </button>
                ))}
              </div>

              {visibleProjects.length > 0 ? (
                <motion.div layout className="portfolio-grid">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleProjects.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        onSelect={setSelectedProject}
                        reducedMotion={prefersReducedMotion}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <p className="portfolio-filter-empty" role="status">
                  No projects are available in this category yet.
                </p>
              )}
            </>
          ) : (
            <PortfolioEmptyState />
          )}
        </div>
      </Container>

      <ProjectDetailModal
        project={selectedProject}
        onClose={closeProject}
      />
    </section>
  )
}
