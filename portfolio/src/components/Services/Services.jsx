import React from 'react'
import { motion } from 'framer-motion'
import { servicesData } from '../../data/servicesData'
import { fadeInUp, staggerContainer } from '../../utils/animations'
import './Services.css'

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div
          className="services-header"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        >
          <p className="section-eyebrow">Services</p>
          <h2 className="section-title">Engineering for teams that crave momentum</h2>
          <p className="section-subtitle">
            Choose a partnership model that fits where you are — and where you need to ship next.
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
        >
          {servicesData.map((service) => (
            <motion.div key={service.title} className="service-card" variants={fadeInUp} whileHover={{ y: -6 }}>
              <div className="service-glow" />
              <div className="service-meta">
                <span className="service-dot" />
                <span className="service-label">Core offering</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button className="btn btn-secondary service-cta">Book discovery session</button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
