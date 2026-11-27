import { imageAssetManifest } from './imageAssetManifest'

/**
 * Central site configuration for Anshi Gupta Portfolio.
 * Update this file to change brand content, hero media and navigation.
 */

export const brand = {
  name: 'Anshi Gupta',
  nameFirst: 'Anshi',
  nameLast: 'Gupta',
  title: 'Professional Choreographer',
  descriptor: 'Choreographer',
  tagline: 'Every movement tells a story.',
  roles: 'Choreographer · Dance Artist · Performer',
  intro:
    'Based in Bhopal, Madhya Pradesh, Anshi Gupta creates choreography for wedding celebrations, Bollywood performances, dance classes and creative collaborations.',
}

export const siteUrl = 'https://anshi-portfolio.web.app/'

export const regionalServiceAreas = {
  primary: {
    city: 'Bhopal',
    region: 'Madhya Pradesh',
    country: 'India',
  },
  nearby: [
    { city: 'Sehore', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Raisen', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Vidisha', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Narmadapuram', alternateName: 'Hoshangabad', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Itarsi', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Sagar', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Ujjain', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Indore', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Jabalpur', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Gwalior', region: 'Madhya Pradesh', country: 'India' },
    { city: 'Jhansi', region: 'Uttar Pradesh', country: 'India' },
  ],
  description:
    'Based in Bhopal, Madhya Pradesh, Anshi Gupta welcomes choreography enquiries from Bhopal and nearby cities, including Gwalior and Jhansi. Travel and availability can be discussed for each booking.',
}

/**
 * Fill only with Anshi's confirmed contact information.
 * WhatsApp should be an international phone number; Instagram must be an
 * official Instagram profile URL. Empty values are intentionally hidden.
 */
export const contactDetails = {
  email: 'artistanshigupta98@gmail.com',
  phone: '9575464156',
  whatsappNumber: '9575464156',
  instagramUrl: 'https://www.instagram.com/anshi_minimax',
  serviceArea: 'Bhopal, Madhya Pradesh, India',
}

export const hero = {
  eyebrow: 'The Art of Movement',
  ctaPrimary: { label: 'Explore My Work', href: '#portfolio' },
  ctaSecondary: { label: "Let's Connect", href: '#contact' },
  scrollLabel: 'Scroll to explore',

  /**
   * Set `type` to 'image' or 'video'.
   * Replace `imageSrc` with the real hero photograph path when available.
   * For video, set `videoSrc` to a local /videos/ path or leave null to fall back to image.
   */
  type: 'image',
  imageSrc: imageAssetManifest.hero.desktop,
  imageSrcMobile: imageAssetManifest.hero.mobile,
  imageAlt: 'Group portrait in coordinated traditional attire outdoors',
  imagePosition: 'center 20%',
  videoSrc: null,          // e.g. '/videos/hero-reel.mp4'
}

export const about = {
  eyebrow: 'Meet the Choreographer',
  headingLine1: 'The Artist',
  headingLine2: 'Behind the Movement',
  pullQuote:
    'Every performance begins with an idea, a rhythm and a story waiting to be expressed through movement.',
  bio: 'Based in Bhopal, Madhya Pradesh, Anshi Gupta is a choreographer and dance artist passionate about bringing music to life through creative movement, expression and performance.',
  para2:
    'From wedding choreography and group performances to individual dance training and cinematic choreography, the focus is on creating performances that feel expressive, engaging and memorable.',
  para3:
    'Every choreography is approached with attention to music, movement, individual expression and the unique character of the performance.',
  cta: { label: 'Explore My Choreography', href: '#services' },
  image: imageAssetManifest.about,
  imageAlt: 'Anshi Gupta — Professional Choreographer and Dance Artist',
}

export const navLinks = [
  { label: 'Home',         href: '#' },
  { label: 'About',        href: '#about' },
  { label: 'Services',     href: '#services' },
  { label: 'Dance Styles', href: '#dance-styles' },
  { label: 'Portfolio',    href: '#portfolio' },
  { label: 'Videos',       href: '#videos' },
  { label: 'Reviews',      href: '#testimonials' },
  { label: 'Gallery',      href: '#gallery' },
  { label: 'Contact',      href: '#contact' },
]
