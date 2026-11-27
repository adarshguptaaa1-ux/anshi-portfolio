import { imageAssetManifest } from './imageAssetManifest'

/**
 * Dance styles showcased in Anshi Gupta's portfolio.
 * Stable IDs are used for future portfolio section filtering.
 * Update image paths when real photographs are available.
 */
export const danceStyles = [
  {
    id: 'bollywood',
    number: '01',
    title: 'Bollywood',
    subtitle: 'Rhythm. Expression. Energy.',
    description:
      'Colourful, expressive choreography inspired by the energy of Bollywood music, storytelling and performance.',
    image: imageAssetManifest.danceStyles.bollywood,
    imageAlt: 'Anshi Gupta performing expressive Bollywood choreography',
    displayOrder: 1,
  },
  {
    id: 'western',
    number: '02',
    title: 'Western',
    subtitle: 'Freedom. Flow. Expression.',
    description:
      'Contemporary movement and modern dance expression shaped by rhythm, creativity and individual style.',
    image: imageAssetManifest.danceStyles.western,
    imageAlt: 'Dynamic contemporary Western dance movement choreographed by Anshi Gupta',
    displayOrder: 2,
  },
  {
    id: 'semi-classical',
    number: '03',
    title: 'Semi-Classical',
    subtitle: 'Grace. Tradition. Expression.',
    description:
      'An expressive blend of classical-inspired movement and contemporary presentation, celebrating grace, rhythm and storytelling.',
    image: imageAssetManifest.danceStyles.semiClassical,
    imageAlt: 'Graceful semi-classical dance performance choreographed by Anshi Gupta',
    displayOrder: 3,
  },
  {
    id: 'hip-hop',
    number: '04',
    title: 'Hip-Hop',
    subtitle: 'Beat. Attitude. Power.',
    description:
      'High-energy movement shaped by rhythm, individuality, confidence and musical expression.',
    image: imageAssetManifest.danceStyles.hipHop,
    imageAlt: 'High-energy Hip-Hop dance performance choreographed by Anshi Gupta',
    displayOrder: 4,
  },
  {
    id: 'waacking',
    number: '05',
    title: 'Waacking',
    subtitle: 'Arm Movements. Musicality. Expression.',
    description:
      'An expressive dance style centred around dynamic arm movements, musical interpretation, confidence and individuality.',
    image: imageAssetManifest.danceStyles.waacking,
    imageAlt: 'Expressive Waacking dance performance with dynamic arm movements by Anshi Gupta',
    displayOrder: 5,
  },
]
