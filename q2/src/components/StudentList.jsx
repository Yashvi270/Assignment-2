import StudentCard from './StudentCard'

function StudentList() {

  const students = [
    {
      id: 1,
      name: 'Rahul',
      course: 'MERN',
      marks: 85
    },
    {
      id: 2,
      name: 'Priya',
      course: 'PHP',
      marks: 72
    },
    {
      id: 3,
      name: 'Amit',
      course: '.NET',
      marks: 35
    },
    {
      id: 4,
      name: 'Neha',
      course: 'c#',
      marks: 90
    }
  ]

  return (
    <div>
      <h3 className="mb-3">Student List</h3>
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          course={student.course}
          marks={student.marks}
        />
      ))}
    </div>
  )
}
export default StudentList
