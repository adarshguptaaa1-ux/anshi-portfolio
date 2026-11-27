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
    'From wedding celebrations to cinematic performances — bringing music to life through movement, creativity and expression.',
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
  imageSrc: null,          // e.g. '/images/hero/hero-main.jpg' — null = show elegant placeholder
  imageAlt: 'Anshi Gupta — Professional Choreographer',
  imagePosition: 'center 20%',
  videoSrc: null,          // e.g. '/videos/hero-reel.mp4'
}

export const about = {
  eyebrow: 'Meet the Choreographer',
  headingLine1: 'The Artist',
  headingLine2: 'Behind the Movement',
  pullQuote:
    'Every performance begins with an idea, a rhythm and a story waiting to be expressed through movement.',
  bio: 'Anshi Gupta is a choreographer and dance artist passionate about bringing music to life through creative movement, expression and performance.',
  para2:
    'From wedding choreography and group performances to individual dance training and cinematic choreography, the focus is on creating performances that feel expressive, engaging and memorable.',
  para3:
    'Every choreography is approached with attention to music, movement, individual expression and the unique character of the performance.',
  cta: { label: 'Explore My Choreography', href: '#services' },
  image: null, // Replace with '/images/about/anshi-portrait.jpg' when available
  imageAlt: 'Anshi Gupta — Professional Choreographer and Dance Artist',
}

export const navLinks = [
  { label: 'Home',         href: '#' },
  { label: 'About',        href: '#about' },
  { label: 'Services',     href: '#services' },
  { label: 'Dance Styles', href: '#dance-styles' },
  { label: 'Portfolio',    href: '#portfolio' },
  { label: 'Gallery',      href: '#gallery' },
  { label: 'Contact',      href: '#contact' },
]
