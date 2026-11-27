import { imageAssetManifest } from './imageAssetManifest'

const videoPath = (path) => `/videos/${path}`

export const videoAssetManifest = {
  wedding: [
    {
      id: 'wedding-01',
      src: videoPath('wedding/wedding-01.mp4'),
      title: 'Wedding & Sangeet Choreography 01',
      description: 'Wedding & Sangeet choreography.',
      thumbnail: imageAssetManifest.videoThumbnails.wedding,
      thumbnailAlt: 'Frame from the Wedding & Sangeet choreography video',
      displayOrder: 1,
    },
  ],
  school: [
    {
      id: 'school-01',
      src: videoPath('school/school-01.mp4'),
      title: 'School Choreography 01',
      description: 'School choreography performance.',
      thumbnail: imageAssetManifest.videoThumbnails.school,
      thumbnailAlt: 'Frame from the school choreography video',
      displayOrder: 2,
    },
  ],
  reviews: [
    {
      id: 'review-01',
      src: videoPath('reviews/review-01.mp4'),
      title: 'Client Review 01',
      description: 'Client review video.',
      thumbnail: imageAssetManifest.videoThumbnails.reviews.first,
      thumbnailAlt: 'Frame from client review video 01',
      displayOrder: 1,
    },
    {
      id: 'review-02',
      src: videoPath('reviews/review-02.mp4'),
      title: 'Client Review 02',
      description: 'Client review video.',
      thumbnail: imageAssetManifest.videoThumbnails.reviews.second,
      thumbnailAlt: 'Frame from client review video 02',
      displayOrder: 2,
    },
  ],
}
