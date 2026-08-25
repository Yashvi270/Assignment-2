import { useEffect, useState } from 'react'

function Employees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/employees.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch employee data')
        }

        return response.json()
      })
      .then((data) => {
        setEmployees(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="container mt-5">
        <h4>Loading employees...</h4>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Q8 - Employee Details
      </h2>

      <div className="card shadow p-3">

        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                  <td>₹{employee.salary}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  )
}

export default Employees