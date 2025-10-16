import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ProjectModal.css';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close modal">
              ✕
            </button>

            <div className="modal-header">
              <img src={project.image} alt={project.title} className="modal-image" />
              <div className="modal-header-content">
                <h2 className="modal-title">{project.title}</h2>
                <span className="modal-category">{project.category}</span>
              </div>
            </div>

            <div className="modal-body">
              <section className="modal-section">
                <h3>Description</h3>
                <p>{project.description}</p>
                {project.longDescription && <p>{project.longDescription}</p>}
              </section>

              {project.features && project.features.length > 0 && (
                <section className="modal-section">
                  <h3>Key Features</h3>
                  <ul className="features-list">
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="modal-section">
                <h3>Technologies Used</h3>
                <div className="modal-tech-stack">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="modal-tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {project.challenges && (
                <section className="modal-section">
                  <h3>Challenges & Solutions</h3>
                  <p>{project.challenges}</p>
                </section>
              )}

              {project.metrics && (
                <section className="modal-section">
                  <h3>Project Metrics</h3>
                  <div className="metrics-grid">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="metric-item">
                        <span className="metric-value">{value}</span>
                        <span className="metric-label">{key}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className="modal-actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-button primary"
                  >
                    View Live Site
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-button secondary"
                  >
                    View Source Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;