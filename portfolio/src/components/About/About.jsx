// About section with personal story and statistics
import React from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../../data/personalInfo'
import { fadeInUp, slideInLeft, slideInRight, staggerContainer } from '../../utils/animations'
import './About.css'

const About = () => {
  // Statistics data
  const stats = [
    { number: '4+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '30+', label: 'Happy Clients' },
    { number: '15+', label: 'Technologies' }
  ]

  // Skills highlights
  const skillHighlights = [
    'Frontend Development',
    'Backend Architecture', 
    'UI/UX Design',
    'DevOps & Deployment',
    'Performance Optimization',
    'Team Leadership'
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="about-content">
          {/* Text Content */}
          <motion.div
            className="about-text"
            variants={slideInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <div className="text-content">
              <h3>Hello! I'm {personalInfo.name.split(' ')[0]}</h3>
              
              <div className="about-description">
                <p>{personalInfo.about}</p>
                
                <p>
                  I believe in creating solutions that not only look great but 
                  also provide exceptional user experiences and solve real-world 
                  problems efficiently.
                </p>

                <p>
                  When I'm not coding, you can find me exploring new technologies, 
                  contributing to open-source projects, or enjoying outdoor activities 
                  that help me maintain a healthy work-life balance.
                </p>
              </div>

              {/* Skill Highlights */}
              <div className="skill-highlights">
                <h4>What I Do</h4>
                <div className="highlights-grid">
                  {skillHighlights.map((skill, index) => (
                    <div key={index} className="highlight-item">
                      <span className="highlight-icon">▸</span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            className="about-visual"
            variants={slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {/* Profile Card */}
            <div className="profile-card">
              <div className="card-header">
                <div className="profile-image">
                  {/* Replace with actual profile image */}
                  <div className="image-placeholder">
                    <span>👨‍💻</span>
                  </div>
                </div>
                <div className="profile-info">
                  <h4>{personalInfo.name}</h4>
                  <p>{personalInfo.title}</p>
                  <span className="location">
                    📍 {personalInfo.location}
                  </span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="stat-item"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Current Focus */}
              <div className="current-focus">
                <h5>Currently Focusing On</h5>
                <div className="focus-items">
                  <span className="focus-tag">React 18</span>
                  <span className="focus-tag">Next.js 14</span>
                  <span className="focus-tag">TypeScript</span>
                  <span className="focus-tag">AI Integration</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          className="about-extra"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div className="extra-item" variants={fadeInUp}>
            <h4>My Philosophy</h4>
            <p>
              I believe in writing clean, maintainable code and building 
              applications that are scalable, performant, and user-friendly. 
              Every project is an opportunity to learn and grow.
            </p>
          </motion.div>

          <motion.div className="extra-item" variants={fadeInUp}>
            <h4>My Approach</h4>
            <p>
              I follow agile methodologies and believe in continuous integration 
              and delivery. Testing and code quality are never afterthoughts 
              but integral parts of the development process.
            </p>
          </motion.div>

          <motion.div className="extra-item" variants={fadeInUp}>
            <h4>My Goal</h4>
            <p>
              To create technology that makes people's lives better, whether 
              it's through a beautifully designed interface or a highly 
              efficient backend system.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About