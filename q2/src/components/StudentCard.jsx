function StudentCard({ name, course, marks }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">Course: {course}</p>
        <p className="card-text">Marks: {marks}</p>
    
        {
        marks >= 40 ? (<span className="badge bg-success">Pass</span>) : 
        ( <span className="badge bg-danger">Fail</span>)}
      </div>
    </div>
  )
}

export default StudentCard
