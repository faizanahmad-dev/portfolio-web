// Skills section with interactive skill cards and filtering
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillsData, skillCategories } from '../../data/skillsData'
import { fadeInUp, staggerContainer } from '../../utils/animations'
import SkillCard from './SkillCard/SkillCard'
import './Skills.css'

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  // Filter skills based on active category
  const filteredSkills = skillsData.filter(skill => 
    activeFilter === 'all' || skill.category === activeFilter
  )

  return (
    <section id="skills" className="skills">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="skills-filter"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {skillCategories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.name}
              <span className="filter-count">({category.count})</span>
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          className="skills-grid"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="grid-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredSkills.map((skill, index) => (
                <SkillCard 
                  key={skill.id} 
                  skill={skill} 
                  index={index}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills