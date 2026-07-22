/**
 * Nova Portfolio — Main Application
 *
 * Premium, modern frontend developer portfolio featuring:
 * - Glassmorphism UI with soft gradients and glowing effects
 * - Dark mode with localStorage persistence
 * - Smooth scroll animations (IntersectionObserver)
 * - Typing text effect in hero section
 * - Animated counters and progress bars
 * - Fully responsive design
 * - Accessible (ARIA labels, keyboard navigation)
 * - SEO-friendly semantic HTML
 */

import { useEffect } from 'react'
import { useDarkMode } from './hooks/useDarkMode'

// Components
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Projects from './components/Projects'
import Stats from './components/Stats'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'

export default function App() {
  const { isDark, toggle: toggleDark } = useDarkMode()

  // Apply dark class to <html> element
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  return (
    <div className="min-h-screen bg-dark-950 text-white overflow-x-hidden">
      {/* Noise texture overlay for premium feel */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Scroll progress indicator */}
      <ScrollProgress />

      {/* Sticky navigation */}
      <Navbar isDark={isDark} toggleDark={toggleDark} />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Stats />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top button */}
      <BackToTop />
    </div>
  )
}
