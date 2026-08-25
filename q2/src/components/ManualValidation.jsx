import { useState } from 'react'

function ManualValidation() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value,
    })

    validateField(name, value)
  }

  const validateField = (name, value) => {
    let message = ''

    if (name === 'name') {
      if (value.trim() === '') {
        message = 'Name is required'
      } else if (value.length < 3) {
        message = 'Name must be at least 3 characters'
      }
    }

    if (name === 'email') {
      if (value.trim() === '') {
        message = 'Email is required'
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        message = 'Enter a valid email address'
      }
    }

    if (name === 'password') {
      if (value.trim() === '') {
        message = 'Password is required'
      } else if (value.length < 6) {
        message = 'Password must be at least 6 characters'
      }
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: message,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    let newErrors = {}

    if (form.name.trim() === '') {
      newErrors.name = 'Name is required'
    }

    if (form.email.trim() === '') {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Enter a valid email address'
    }

    if (form.password.trim() === '') {
      newErrors.password = 'Password is required'
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      alert('Form submitted successfully!')
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '500px' }}>

        <h2 className="text-center mb-4">
          Q6 - Manual Form Validation
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-3">
            <label className="form-label">
              Name
            </label>

            <input
              type="text"
              name="name"
              className={`form-control ${
                errors.name ? 'is-invalid' : ''
              }`}
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <div className="invalid-feedback">
                {errors.name}
              </div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">
              Email
            </label>

            <input
              type="text"
              name="email"
              className={`form-control ${
                errors.email ? 'is-invalid' : ''
              }`}
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
              <div className="invalid-feedback">
                {errors.email}
              </div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">
              Password
            </label>

            <input type="password" name="password"
                className={`form-control ${
                errors.password ? 'is-invalid' : ''
              }`}
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />

            {errors.password && (
              <div className="invalid-feedback">
                {errors.password}
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>

        </form>

      </div>
    </div>
  )
}

export default ManualValidation