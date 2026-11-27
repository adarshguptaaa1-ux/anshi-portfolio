/**
 * Add verified choreography projects here when approved photographs or video
 * are available. Do not add demo work, unverified credits, years, or locations.
 *
 * Each project supports:
 * id, title, category, shortDescription, image, imageAlt, videoUrl,
 * mediaType ('image' | 'video' | 'mixed'), featured, displayOrder.
 * year and location are optional and should only be included when verified.
 */
import { imageAssetManifest } from './imageAssetManifest'

export const projects = [
  {
    id: 'group-choreography-rehearsal',
    title: 'Group Choreography Rehearsal',
    category: 'Choreography',
    shortDescription: 'A group practices a coordinated dance sequence together.',
    image: imageAssetManifest.portfolio.groupRehearsal,
    imageAlt: 'A group practicing a coordinated dance movement in a bright room',
    mediaType: 'image',
    featured: true,
    displayOrder: 1,
  },
]

export const portfolioContent = {
  eyebrow: 'Selected Work',
  heading: 'Choreography in Motion',
  description:
    'Every performance tells a story. Explore a selection of choreography concepts, dance performances and creative expressions.',
  emptyHeading: 'Every performance has a story.',
  emptyDescription:
    'Selected choreography projects and performance photographs will be featured here.',
}
