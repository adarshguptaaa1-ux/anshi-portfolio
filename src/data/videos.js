import { videoAssetManifest } from './videoAssetManifest'

/**
 * Use only supplied video files and verified details.
 * Do not add demo videos, speaker identities, quotes, or unverified credits.
 *
 * Choreography videos are served locally from the public/videos directory.
 */
export const videos = [
  ...videoAssetManifest.wedding.map((video) => ({
    ...video,
    category: 'Wedding & Sangeet',
    localSrc: video.src,
    thumbnailAlt: video.thumbnailAlt,
    featured: video.displayOrder === 1,
  })),
  ...videoAssetManifest.school.map((video) => ({
    ...video,
    category: 'School Choreography',
    localSrc: video.src,
    thumbnailAlt: video.thumbnailAlt,
    featured: video.displayOrder === 1,
  })),
]

export const testimonials = videoAssetManifest.reviews

export const videoCategories = [
  'Wedding & Sangeet',
  'School Choreography',
]

export const videoContent = {
  eyebrow: 'The Art of Movement',
  heading: 'Choreography in Motion',
  description: 'Wedding & Sangeet and school choreography videos.',
  emptyHeading: 'Choreography films will appear here.',
  emptyDescription: 'Wedding & Sangeet and school choreography videos will be featured when available.',
}
