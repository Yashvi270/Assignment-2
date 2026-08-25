import { useEffect, useState } from 'react'

function Students() {
  const [students, setStudents] = useState([])

  const [search, setSearch] = useState('')
  const [semester, setSemester] = useState('')
  const [division, setDivision] = useState('')
  const [gender, setGender] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/students.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch student data')
        }

        return response.json()
      })
      .then((data) => {
        setStudents(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  const filteredStudents = students.filter((student) => {

    const matchesSearch =
      student.firstname
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesSemester =
      semester === '' ||
      student.semester.toString() === semester

    const matchesDivision =
      division === '' ||
      student.div === division

    const matchesGender =
      gender === '' ||
      student.gender === gender

    return (
      matchesSearch &&
      matchesSemester &&
      matchesDivision &&
      matchesGender
    )
  })

  const clearFilters = () => {
    setSearch('')
    setSemester('')
    setDivision('')
    setGender('')
  }

  if (loading) {
    return (
      <div className="container mt-5">
        <h4>Loading students...</h4>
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
        Q9 - Student Search and Filtering
      </h2>

      {/* Search and Filters */}
      <div className="card shadow p-4 mb-4">

        <div className="row g-3">

          {/* Search */}
          <div className="col-md-4">
            <label className="form-label">
              Search by First Name
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter first name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Semester */}
          <div className="col-md-2">
            <label className="form-label">
              Semester
            </label>

            <select
              className="form-select"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="">All</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </div>

          {/* Division */}
          <div className="col-md-2">
            <label className="form-label">
              Division
            </label>

            <select
              className="form-select"
              value={division}
              onChange={(e) => setDivision(e.target.value)}
            >
              <option value="">All</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>

          {/* Gender */}
          <div className="col-md-2">
            <label className="form-label">
              Gender
            </label>

            <select
              className="form-select"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">All</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Clear */}
          <div className="col-md-2 d-flex align-items-end">
            <button
              className="btn btn-secondary w-100"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>

        </div>
      </div>

      {/* Student Table */}
      <div className="card shadow p-3">

        <h5 className="mb-3">
          Students Found: {filteredStudents.length}
        </h5>

        <div className="table-responsive">

          <table className="table table-bordered table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Semester</th>
                <th>Division</th>
                <th>Gender</th>
                <th>Course</th>
              </tr>
            </thead>

            <tbody>

              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.firstname}</td>
                    <td>{student.lastname}</td>
                    <td>{student.semester}</td>
                    <td>{student.div}</td>
                    <td>{student.gender}</td>
                    <td>{student.course}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    No students found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>

    </div>
  )
}

export default Students