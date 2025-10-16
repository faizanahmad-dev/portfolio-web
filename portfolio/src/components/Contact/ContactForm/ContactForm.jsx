// Contact form with validation and email submission
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from '../../../hooks/useForm'
import { validateEmail } from '../../../utils/helpers'
import { fadeInUp } from '../../../utils/animations'
import './ContactForm.css'

const ContactForm = () => {
  const [submitStatus, setSubmitStatus] = useState(null) // null, 'success', 'error'
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form validation function
  const validateForm = (values) => {
    const errors = {}

    if (!values.name.trim()) {
      errors.name = 'Name is required'
    } else if (values.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters'
    }

    if (!values.email.trim()) {
      errors.email = 'Email is required'
    } else if (!validateEmail(values.email)) {
      errors.email = 'Please enter a valid email address'
    }

    if (!values.subject.trim()) {
      errors.subject = 'Subject is required'
    } else if (values.subject.trim().length < 5) {
      errors.subject = 'Subject must be at least 5 characters'
    }

    if (!values.message.trim()) {
      errors.message = 'Message is required'
    } else if (values.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters'
    }

    return errors
  }

  // Initial form values
  const initialValues = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }

  // Use custom form hook
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    reset
  } = useForm(initialValues, validateForm)

  // Form submission handler
  const onSubmit = async (formValues) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Simulate API call - replace with actual email service
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Here you would integrate with your email service (EmailJS, etc.)
      console.log('Form submitted:', formValues)
      
      setSubmitStatus('success')
      reset()
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.form
      className="contact-form"
      onSubmit={handleSubmit(onSubmit)}
      variants={fadeInUp}
    >
      {/* Name Field */}
      <div className="form-group">
        <label htmlFor="name" className="form-label">
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          className={`form-input ${errors.name ? 'error' : ''}`}
          placeholder="Enter your full name"
          disabled={isSubmitting}
        />
        {errors.name && (
          <span className="error-message">{errors.name}</span>
        )}
      </div>

      {/* Email Field */}
      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email Address *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          className={`form-input ${errors.email ? 'error' : ''}`}
          placeholder="Enter your email address"
          disabled={isSubmitting}
        />
        {errors.email && (
          <span className="error-message">{errors.email}</span>
        )}
      </div>

      {/* Subject Field */}
      <div className="form-group">
        <label htmlFor="subject" className="form-label">
          Subject *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={values.subject}
          onChange={handleChange}
          className={`form-input ${errors.subject ? 'error' : ''}`}
          placeholder="What's this about?"
          disabled={isSubmitting}
        />
        {errors.subject && (
          <span className="error-message">{errors.subject}</span>
        )}
      </div>

      {/* Message Field */}
      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          className={`form-textarea ${errors.message ? 'error' : ''}`}
          placeholder="Tell me about your project or just say hello..."
          rows="6"
          disabled={isSubmitting}
        />
        {errors.message && (
          <span className="error-message">{errors.message}</span>
        )}
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
        disabled={isSubmitting}
        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
      >
        {isSubmitting ? (
          <>
            <div className="spinner"></div>
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </motion.button>

      {/* Submission Status */}
      {submitStatus && (
        <motion.div
          className={`submit-status ${submitStatus}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {submitStatus === 'success' ? (
            <>
              <span className="status-icon">✅</span>
              <div>
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for your message. I'll get back to you soon.</p>
              </div>
            </>
          ) : (
            <>
              <span className="status-icon">❌</span>
              <div>
                <h4>Failed to Send Message</h4>
                <p>Please try again later or contact me directly via email.</p>
              </div>
            </>
          )}
        </motion.div>
      )}
    </motion.form>
  )
}

export default ContactForm