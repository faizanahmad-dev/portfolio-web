import React from 'react'
import { motion } from 'framer-motion'
import { experienceData } from '../../data/experienceData'
import { fadeInUp, staggerContainer } from '../../utils/animations'
import './Experience.css'

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.div
          className="experience-header"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        >
          <p className="section-eyebrow">Trajectory</p>
          <h2 className="section-title">Experience that scales with ambition</h2>
          <p className="section-subtitle">
            A hybrid of product thinking, design sensitivity, and engineering craft powering teams that move fast without
            breaking quality.
          </p>
        </motion.div>

        <motion.div
          className="experience-timeline"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        >
          {experienceData.map((item, index) => (
            <motion.article key={item.company} className="timeline-card" variants={fadeInUp}>
              <div className="timeline-meta">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-company">{item.company}</span>
              </div>
              <div className="timeline-body">
                <h3>{item.role}</h3>
                <p>{item.description}</p>
                <ul className="timeline-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
              <div className="timeline-index">0{index + 1}</div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
