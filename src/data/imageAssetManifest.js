const imagePath = (path) => `/images/${path}.jpg`

export const imageAssetManifest = {
  hero: {
    desktop: imagePath('hero/hero-main-desktop'),
    mobile: null,
  },
  about: imagePath('about/about-portrait'),
  danceStyles: {
    bollywood: null,
    western: null,
    semiClassical: null,
    hipHop: null,
    waacking: null,
  },
  services: {
    weddingSangeet: imagePath('video-thumbnails/wedding-01'),
    schoolGroupRehearsal: imagePath('services/service-school-group-rehearsal'),
    liveShowStage: null,
    personalDanceClass: null,
    musicVideoSet: null,
  },
  portfolio: {
    groupRehearsal: imagePath('dance-styles/dance-bollywood'),
  },
  gallery: {
    schoolStagePerformance: imagePath('services/service-school-group-rehearsal'),
  },
  videoThumbnails: {
    wedding: imagePath('video-thumbnails/wedding-01'),
    school: imagePath('video-thumbnails/school-01'),
    reviews: {
      first: imagePath('video-thumbnails/review-01'),
      second: imagePath('video-thumbnails/review-02'),
    },
  },
}
