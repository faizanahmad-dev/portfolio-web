// Main entry point for the React application
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async' // For managing document head
import App from './App.jsx'
import './index.css' // Global styles

// Render the app to the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* HelmetProvider for SEO and meta tag management */}
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>,
)