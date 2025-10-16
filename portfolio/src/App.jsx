// Main App component - Root component of the application
import React from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { LoadingProvider } from './contexts/LoadingContext'
import Header from './components/common/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Experience from './components/Experience/Experience'
import Services from './components/Services/Services'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
import Footer from './components/common/Footer/Footer'
import ScrollToTop from './components/common/ScrollToTop/ScrollToTop'
import './styles/global.css'

function App() {
  return (
    /* ThemeProvider for global dark/light mode management */
    <ThemeProvider>
      {/* LoadingProvider for global loading states */}
      <LoadingProvider>
        <div className="app">
          <Header />
          <main>
            <Hero />
            <About />
            <Experience />
            <Services />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </LoadingProvider>
    </ThemeProvider>
  )
}

export default App