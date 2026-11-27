import './index.css'
import './styles/animations.css'

import Navbar       from './components/Navbar'
import Footer       from './components/Footer'
import ScrollToTop  from './components/ScrollToTop'
import StructuredData from './components/StructuredData'

import Hero         from './sections/Hero'
import About        from './sections/About'
import Services     from './sections/Services'
import DanceStyles  from './sections/DanceStyles'
import Portfolio    from './sections/Portfolio'
import VideoShowcase from './sections/VideoShowcase'
import ClientTestimonials from './sections/ClientTestimonials'
import PhotoGallery from './sections/PhotoGallery'
import WhyAnshi     from './sections/WhyAnshi'
import Contact      from './sections/Contact'

export default function App() {
  return (
    <>
      <StructuredData />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <DanceStyles />
        <Portfolio />
        <VideoShowcase />
        <ClientTestimonials />
        <PhotoGallery />
        <WhyAnshi />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  )
}
