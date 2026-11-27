/**
 * Add approved photographs and verified details here when supplied.
 * Do not add placeholder records, unverified locations, years, or credits.
 *
 * Each entry supports: id, title, category, description, image, imageAlt,
 * displayOrder, and optional verified year and location.
 */
import { imageAssetManifest } from './imageAssetManifest'

export const gallery = [
  {
    id: 'school-stage-performance',
    title: 'School Stage Performance',
    category: 'Performances',
    description: 'Students perform together on a lit stage.',
    image: imageAssetManifest.gallery.schoolStagePerformance,
    imageAlt: 'Students in school uniforms performing on a lit stage',
    displayOrder: 1,
  },
]

export const galleryCategories = [
  'Performances',
  'Choreography',
  'Portraits',
  'Behind the Scenes',
  'Weddings',
]

export const galleryContent = {
  eyebrow: 'Behind the Movement',
  heading: 'Moments in Motion',
  description:
    'A collection of expressions, performances and moments that capture the beauty of dance.',
  emptyHeading: 'The beauty is in the moments.',
  emptyDescription:
    'Performance photographs, creative portraits and behind-the-scenes moments will be featured here.',
}
