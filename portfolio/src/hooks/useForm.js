// Custom hook for form state management and validation
import { useState } from 'react'

export const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setValues({
      ...values,
      [name]: value
    })

    // Clear error when user starts typing in the field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

  // Handle form submission with validation
  const handleSubmit = (onSubmit) => async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Run validation if validate function provided
    const validationErrors = validate ? validate(values) : {}
    setErrors(validationErrors)

    // If no errors, call onSubmit function
    if (Object.keys(validationErrors).length === 0) {
      await onSubmit(values)
    }

    setIsSubmitting(false)
  }

  // Reset form to initial values
  const reset = () => {
    setValues(initialValues)
    setErrors({})
  }

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    reset
  }
}