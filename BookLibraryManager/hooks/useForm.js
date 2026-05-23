// hooks/useForm.js
// Reusable form hook — manages field values, validation errors, and submission state

import { useState } from 'react';

/**
 * @param {Object} initialValues  - initial field values
 * @param {Function} validateFn   - function(values) => errors object
 */
const useForm = (initialValues, validateFn) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  /** Update a single field value */
  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear the error for this field as user types
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  /** Run validation — returns true if valid */
  const validate = () => {
    if (!validateFn) return true;
    const newErrors = validateFn(values);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /** Reset form to initial values */
  const resetForm = (newValues = initialValues) => {
    setValues(newValues);
    setErrors({});
    setSubmitting(false);
  };

  /**
   * Handle form submission:
   * - validates first
   * - calls the provided onSubmit callback
   * - manages submitting flag
   */
  const handleSubmit = async (onSubmit) => {
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    values,
    errors,
    submitting,
    handleChange,
    handleSubmit,
    resetForm,
    setValues,
    setErrors,
  };
};

export default useForm;
