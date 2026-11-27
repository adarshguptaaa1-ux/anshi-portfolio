const imagePath = (path) => `/images/${path}.jpg`

export const imageAssetManifest = {
  hero: {
    desktop: imagePath('hero/hero-main-desktop'),
    mobile: imagePath('hero/hero-main-mobile'),
  },
  about: imagePath('about/about-portrait'),
  danceStyles: {
    bollywood: imagePath('dance-styles/dance-bollywood'),
    western: imagePath('dance-styles/dance-western'),
    semiClassical: imagePath('dance-styles/dance-semi-classical'),
    hipHop: imagePath('dance-styles/dance-hip-hop'),
    waacking: imagePath('dance-styles/dance-waacking'),
  },
  services: {
    weddingSangeet: imagePath('services/service-wedding-sangeet'),
    schoolGroupRehearsal: imagePath('services/service-school-group-rehearsal'),
    liveShowStage: imagePath('services/service-live-show-stage'),
    personalDanceClass: imagePath('services/service-personal-dance-class'),
    musicVideoSet: imagePath('services/service-music-video-set'),
  },
  portfolio: [
    imagePath('portfolio/portfolio-01'),
    imagePath('portfolio/portfolio-02'),
    imagePath('portfolio/portfolio-03'),
    imagePath('portfolio/portfolio-04'),
  ],
  videoThumbnails: {
    bollywood: imagePath('video-thumbnails/video-bollywood-thumbnail'),
    weddingSangeet: imagePath('video-thumbnails/video-wedding-sangeet-thumbnail'),
    semiClassical: imagePath('video-thumbnails/video-semi-classical-thumbnail'),
  },
}
