import { useState } from 'react'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Interstitial from './components/Interstitial'
import Services from './components/Services'
import Work from './components/Work'
import FeaturedProjects from './components/FeaturedProjects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="bg-ink text-paper font-body">
      <Preloader onDone={() => setLoaded(true)} />
      <Header />
      <main>
        <Hero />
        {loaded && (
          <>
            <About />
            <Interstitial />
            <Services />
            <Work />
            <FeaturedProjects />
            <Testimonials />
          </>
        )}
      </main>
      {loaded && <Contact />}
    </div>
  )
}
