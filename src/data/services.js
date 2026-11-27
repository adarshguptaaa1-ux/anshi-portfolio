import { imageAssetManifest } from './imageAssetManifest'

/**
 * Choreography services offered by Anshi Gupta.
 * Update image paths when real photographs are available.
 * Do NOT add event management, decoration or party planning services.
 */
export const services = [
  {
    id: 'wedding-choreography',
    number: '01',
    title: 'Wedding Choreography',
    description:
      'Bringing wedding celebrations to life with personalised dance performances, expressive routines and unforgettable group choreography.',
    details: [
      'Sangeet choreography',
      'Bride & groom performances',
      'Bride & groom entry choreography',
      'Family & friends group performances',
      'Couple choreography',
      'Wedding dance sequences',
    ],
    image: imageAssetManifest.services.weddingSangeet,
    imageAlt: 'Wedding sangeet dance performance choreographed by Anshi Gupta',
    category: 'Wedding',
    displayOrder: 1,
  },
  {
    id: 'bollywood-choreography',
    number: '02',
    title: 'Bollywood Dance Choreography',
    description:
      'Expressive and energetic Bollywood choreography designed around music, rhythm, personality and performance.',
    details: [
      'Bollywood dance routines',
      'Group choreography',
      'Individual performances',
      'Song-based choreography',
      'Stage-ready dance sequences',
    ],
    image: imageAssetManifest.danceStyles.bollywood,
    imageAlt: 'Energetic Bollywood dance performance choreographed by Anshi Gupta',
    category: 'Bollywood',
    displayOrder: 2,
  },
  {
    id: 'school-annual-function',
    number: '03',
    title: 'School Annual Function Choreography',
    description:
      'Creative dance routines that bring school performances together through music, coordination and expressive movement.',
    details: [
      'Student group choreography',
      'Annual day performances',
      'Theme-based dance sequences',
      'Individual and group routines',
      'Stage performance preparation',
    ],
    image: imageAssetManifest.services.schoolGroupRehearsal,
    imageAlt: 'Students performing a coordinated stage dance choreographed by Anshi Gupta',
    category: 'School',
    displayOrder: 3,
  },
  {
    id: 'live-show-choreography',
    number: '04',
    title: 'Live Show Choreography',
    description:
      'Dynamic choreography for live performances, stage productions and entertainment shows.',
    details: [
      'Stage choreography',
      'Group dance performances',
      'Performance sequences',
      'Music-based movement',
      'Stage presentation preparation',
    ],
    image: imageAssetManifest.services.liveShowStage,
    imageAlt: 'Professional dancers performing under stage lighting — live show choreography by Anshi Gupta',
    category: 'Live Show',
    displayOrder: 4,
  },
  {
    id: 'personal-dance-classes',
    number: '05',
    title: 'Personal Dance Classes',
    description:
      'Personalised dance sessions focused on learning, expression, movement and building confidence through dance.',
    details: [
      'Individual dance sessions',
      'Personal choreography',
      'Song-based learning',
      'Dance practice',
      'Performance preparation',
    ],
    image: imageAssetManifest.services.personalDanceClass,
    imageAlt: 'Anshi Gupta teaching a personalised dance session',
    category: 'Classes',
    displayOrder: 5,
  },
  {
    id: 'music-album-choreography',
    number: '06',
    title: 'Music Album Choreography',
    description:
      'Creative choreography for music albums and music videos, bringing visual rhythm and artistic expression to every performance.',
    details: [
      'Music video choreography',
      'Artist performance sequences',
      'Camera-aware movement',
      'Group choreography',
      'Song-based concepts',
    ],
    image: imageAssetManifest.services.musicVideoSet,
    imageAlt: 'Professional music video dance performance choreographed by Anshi Gupta',
    category: 'Music Video',
    displayOrder: 6,
  },
  {
    id: 'movie-song-choreography',
    number: '07',
    title: 'Movie Song Choreography',
    description:
      'Expressive and cinematic dance choreography for movie songs and visual productions.',
    details: [
      'Film song choreography',
      'Cinematic dance sequences',
      'Group performances',
      'Song interpretation',
      'Performance-oriented movement',
    ],
    image: imageAssetManifest.services.musicVideoSet,
    imageAlt: 'Cinematic choreography for a movie song production by Anshi Gupta',
    category: 'Film',
    displayOrder: 7,
  },
]
