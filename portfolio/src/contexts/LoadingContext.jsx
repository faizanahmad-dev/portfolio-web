// Loading Context for managing global loading states
import React, { createContext, useContext, useState } from 'react'

const LoadingContext = createContext(undefined)

// Custom hook to access loading context
export const useLoading = () => {
  const context = useContext(LoadingContext)
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider')
  }
  return context
}

// Loading Provider component
export const LoadingProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false)

  // Start loading - set loading state to true
  const startLoading = () => setIsLoading(true)
  
  // Stop loading - set loading state to false
  const stopLoading = () => setIsLoading(false)

  const value = {
    isLoading,
    startLoading,
    stopLoading
  }

  return (
    <LoadingContext.Provider value={value}>
      {children}
    </LoadingContext.Provider>
  )
}