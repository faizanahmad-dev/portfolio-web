// Individual project card with hover effects and action buttons
import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, hoverScale } from '../../../utils/animations'
import { formatDate } from '../../../utils/helpers'
import './ProjectCard.css'

const ProjectCard = ({ project, index, onSelect }) => {
  // Handle live demo click
  const handleDemoClick = (e) => {
    e.stopPropagation()
    window.open(project.demoUrl, '_blank', 'noopener noreferrer')
  }

  // Handle GitHub click
  const handleGitHubClick = (e) => {
    e.stopPropagation()
    window.open(project.githubUrl, '_blank', 'noopener noreferrer')
  }

  return (
    <motion.article
      className="project-card"
      variants={fadeInUp}
      custom={index}
      whileHover="whileHover"
      onClick={() => onSelect(project)}
    >
      {/* Project Image */}
      <div className="project-image">
        <img 
          src={project.image} 
          alt={project.title}
          loading="lazy"
        />
        <div className="project-overlay">
          <div className="project-actions">
            <button 
              className="action-btn primary"
              onClick={handleDemoClick}
            >
              Live Demo
            </button>
            <button 
              className="action-btn secondary"
              onClick={handleGitHubClick}
            >
              Code
            </button>
          </div>
        </div>
        
        {/* Featured Badge */}
        {project.featured && (
          <div className="featured-badge">
            <span>⭐ Featured</span>
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="project-info">
        <div className="project-header">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-date">
            {formatDate(project.startDate)}
          </span>
        </div>

        <p className="project-description">
          {project.shortDescription}
        </p>

        {/* Technology Tags */}
        <div className="project-tech">
          {project.technologies.slice(0, 4).map((tech, techIndex) => (
            <span key={techIndex} className="tech-tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tech-tag more">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Project Footer */}
        <div className="project-footer">
          <div className="project-links">
            <button 
              className="link-btn demo"
              onClick={handleDemoClick}
            >
              View Demo
            </button>
            <button 
              className="link-btn details"
              onClick={() => onSelect(project)}
            >
              Details
            </button>
          </div>
          
          <div className="project-status">
            <span className={`status-badge ${project.status}`}>
              {project.status}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard