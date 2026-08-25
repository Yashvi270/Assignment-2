import StudentList from '../components/StudentList'
import Container from '../components/Container'

function Q2_2() {

  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-4">Q2.2 - React Components</h1>
      <p className="text-center mb-4">
        Conditional Rendering, List, Nested Components
        and Children (Containment)
      </p>
      <Container>
        <StudentList />
      </Container>
    </div>
  )
}

export default Q2_2
