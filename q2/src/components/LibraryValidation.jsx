import { useFormik } from 'formik'
import * as Yup from 'yup'

function LibraryValidation() {
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, 'Name must be at least 3 characters')
        .required('Name is required'),

      email: Yup.string()
        .email('Enter a valid email address')
        .required('Email is required'),

      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
    }),

    onSubmit: (values) => {
      alert('Form submitted successfully!')
      console.log(values)
    },
  })

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '500px' }}>

        <h2 className="text-center mb-4">
          Q7 - Formik & Yup Validation
        </h2>

        <form onSubmit={formik.handleSubmit}>

          {/* Name */}
          <div className="mb-3">
            <label className="form-label">
              Name
            </label>

            <input
              type="text"
              name="name"
              className={`form-control ${
                formik.touched.name && formik.errors.name
                  ? 'is-invalid'
                  : ''
              }`}
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter your name"
            />

            {formik.touched.name && formik.errors.name && (
              <div className="invalid-feedback">
                {formik.errors.name}
              </div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              name="email"
              className={`form-control ${
                formik.touched.email && formik.errors.email
                  ? 'is-invalid'
                  : ''
              }`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter your email"
            />

            {formik.touched.email && formik.errors.email && (
              <div className="invalid-feedback">
                {formik.errors.email}
              </div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className={`form-control ${
                formik.touched.password && formik.errors.password
                  ? 'is-invalid'
                  : ''
              }`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter password"
            />

            {formik.touched.password && formik.errors.password && (
              <div className="invalid-feedback">
                {formik.errors.password}
              </div>
            )}
          </div>
          <button type="submit" className="btn btn-success w-100">
            Submit
          </button>

        </form>
      </div>
    </div>
  )
}

export default LibraryValidation