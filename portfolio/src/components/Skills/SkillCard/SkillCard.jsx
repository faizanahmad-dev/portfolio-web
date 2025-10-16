// Individual skill card with flip animation and progress indicator
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Tilt from 'react-tilt'
import { fadeInUp, hoverScale } from '../../../utils/animations'
import './SkillCard.css'

const SkillCard = ({ skill, index }) => {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      whileHover="whileHover"
    >
      <Tilt options={{ max: 15, scale: 1.05, speed: 1000 }}>
        <motion.div
          className={`skill-card ${isFlipped ? 'flipped' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
          variants={hoverScale}
        >
          <div className="skill-card-inner">
            {/* Front of card */}
            <div className="skill-card-front">
              <div className="skill-header">
                <div 
                  className="skill-icon"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>
                <h3 className="skill-name">{skill.name}</h3>
              </div>
              
              <div className="skill-progress-section">
                <div className="skill-level-text">
                  <span>Proficiency</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="skill-level-bar">
                  <div 
                    className="skill-progress" 
                    style={{ 
                      width: `${skill.level}%`,
                      background: skill.color 
                    }}
                  ></div>
                </div>
              </div>

              <div className="skill-tags">
                {skill.tags.slice(0, 3).map((tag, tagIndex) => (
                  <span key={tagIndex} className="skill-tag">
                    {tag}
                  </span>
                ))}
                {skill.tags.length > 3 && (
                  <span className="skill-tag-more">
                    +{skill.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="skill-flip-hint">
                Click for details
              </div>
            </div>

            {/* Back of card */}
            <div className="skill-card-back">
              <h4>About {skill.name}</h4>
              <p className="skill-experience">{skill.experience}</p>
              <p className="skill-description">{skill.description}</p>
              
              <div className="skill-stats">
                <div className="skill-stat">
                  <span className="stat-value">{skill.projects}+</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="skill-stat">
                  <span className="stat-value">{skill.level}%</span>
                  <span className="stat-label">Proficiency</span>
                </div>
              </div>

              <div className="skill-all-tags">
                <h5>Technologies</h5>
                <div className="tags-grid">
                  {skill.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="skill-tag detailed">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Tilt>
    </motion.div>
  )
}

export default SkillCard