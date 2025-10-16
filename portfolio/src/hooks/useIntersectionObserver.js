// Custom hook for Intersection Observer API
import { useState, useEffect, useRef } from 'react'

export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // Create Intersection Observer instance
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    // Observe the target element
    if (ref.current) {
      observer.observe(ref.current)
    }

    // Cleanup: disconnect observer
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [options])

  // Return ref and intersection state
  return [ref, isIntersecting]
}