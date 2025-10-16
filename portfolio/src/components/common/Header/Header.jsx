// Header component with navigation and theme toggle
import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../../../contexts/ThemeContext'
import { useScrollPosition } from '../../../hooks/useScrollPosition'
import { personalInfo } from '../../../data/personalInfo'
import './Header.css'

const Header = () => {
  const { isDark, toggleTheme } = useTheme()
  const scrollPosition = useScrollPosition()
  
  // Navigation items
  const navItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ]

  // Check if header should have background based on scroll position
  const hasBackground = scrollPosition > 50

  return (
    <motion.header 
      className={`header ${hasBackground ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="nav container">
        {/* Logo/Brand */}
        <motion.div 
          className="nav-brand"
          whileHover={{ scale: 1.05 }}
        >
          <a href="#home" className="brand-link">
            <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
          </a>
        </motion.div>

        {/* Navigation Links */}
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme Toggle */}
        <motion.button 
          className="theme-toggle"
          onClick={toggleTheme}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          <div className={`toggle-track ${isDark ? 'dark' : 'light'}`}>
            <motion.div 
              className="toggle-thumb"
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </div>
        </motion.button>
      </nav>
    </motion.header>
  )
}

export default Header