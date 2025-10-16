// Footer component with navigation, social links, and copyright
import React from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../../../data/personalInfo'
import { fadeInUp, staggerContainer } from '../../../utils/animations'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  // Footer navigation links
  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  // Social links data
  const socialLinks = [
    { 
      name: 'GitHub', 
      href: personalInfo.social.github,
      icon: '🐙'
    },
    { 
      name: 'LinkedIn', 
      href: personalInfo.social.linkedin,
      icon: '💼'
    },
    { 
      name: 'Twitter', 
      href: personalInfo.social.twitter,
      icon: '🐦'
    },
    { 
      name: 'Email', 
      href: `mailto:${personalInfo.email}`,
      icon: '📧'
    }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div 
            className="footer-brand"
            variants={fadeInUp}
          >
            <h3 className="brand-name">
              {personalInfo.name}
            </h3>
            <p className="brand-tagline">
              {personalInfo.title}
            </p>
            <p className="brand-description">
              Creating digital experiences that inspire and innovate
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="footer-links"
            variants={fadeInUp}
          >
            <h4>Quick Links</h4>
            <ul className="links-list">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="footer-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="footer-contact"
            variants={fadeInUp}
          >
            <h4>Get In Touch</h4>
            <div className="contact-info">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="contact-link"
              >
                {personalInfo.email}
              </a>
              <a 
                href={`tel:${personalInfo.phone}`}
                className="contact-link"
              >
                {personalInfo.phone}
              </a>
              <span className="contact-location">
                {personalInfo.location}
              </span>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="footer-social"
            variants={fadeInUp}
          >
            <h4>Follow Me</h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                  <span className="social-name">{social.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="footer-divider"></div>
          
          <div className="bottom-content">
            <p className="copyright">
              © {currentYear} {personalInfo.name}. All rights reserved.
            </p>
            
            <div className="footer-meta">
              <span>Built with React & ❤️</span>
              <span className="meta-separator">•</span>
              <span>Designed for performance</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer