// Custom hook to track scroll position
import { useState, useEffect } from 'react'

export const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0)

  useEffect(() => {
    // Update scroll position on scroll events
    const updatePosition = () => {
      setScrollPosition(window.pageYOffset)
    }

    // Add scroll event listener
    window.addEventListener('scroll', updatePosition)
    
    // Set initial position
    updatePosition()

    // Cleanup: remove event listener
    return () => window.removeEventListener('scroll', updatePosition)
  }, [])

  return scrollPosition
}