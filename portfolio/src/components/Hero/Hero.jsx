// Hero section with typing effect and call-to-action
import React from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { personalInfo } from '../../data/personalInfo'
import { downloadFile } from '../../utils/helpers'
import { fadeInUp, staggerContainer } from '../../utils/animations'
import './Hero.css'

const Hero = () => {
  // Handle CV download
  const handleDownloadCV = () => {
    downloadFile(personalInfo.cvUrl, `${personalInfo.name}_CV.pdf`)
  }

  const heroHighlights = [
    { label: 'Commercial projects shipped', value: '32' },
    { label: 'Avg. lighthouse performance', value: '92%' },
    { label: 'Remote-friendly timezones', value: '3' }
  ]

  return (
    <section id="home" className="hero">
      <motion.div 
        className="hero-container container"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Text Content */}
        <motion.div 
          className="hero-content"
          variants={fadeInUp}
        >
          <div className="hero-pill">available for select collaborations</div>
          <motion.h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>
          
          <motion.div className="hero-subtitle" variants={fadeInUp}>
            <TypeAnimation
              sequence={[
                'Full-Stack Developer',
                2000,
                'UI/UX Enthusiast', 
                2000,
                'Problem Solver',
                2000,
                'Tech Innovator',
                2000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="type-animation"
            />
          </motion.div>

          <motion.p className="hero-description" variants={fadeInUp}>
            {personalInfo.bio}
          </motion.p>

          <motion.div className="hero-buttons" variants={fadeInUp}>
            <button className="btn btn-primary" onClick={handleDownloadCV}>
              Download CV
            </button>
            <a href="#projects" className="btn btn-secondary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Book a Call
            </a>
          </motion.div>

          <motion.div className="hero-metrics" variants={fadeInUp}>
            {heroHighlights.map((item) => (
              <div key={item.label} className="metric-card">
                <span className="metric-value">{item.value}</span>
                <span className="metric-label">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual Element */}
        <motion.div
          className="hero-visual"
          variants={fadeInUp}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="floating-card">
            <div className="card-grid">
              <div className="card-badge">currently shipping</div>
              <div className="card-snippet">
                <span className="snippet-label">Stack</span>
                <p>React · Next.js · Node · Typescript</p>
              </div>
              <div className="card-snippet">
                <span className="snippet-label">Focus</span>
                <p>Design systems, high-perf experiences, AI assisted workflows.</p>
              </div>
              <div className="card-footer">
                <span>// iterate → measure → optimise</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="chevron"></div>
      </motion.div>
    </section>
  )
}

export default Hero