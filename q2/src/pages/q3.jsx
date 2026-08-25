import Counter from '../components/Counter'

function Q2_3() {
  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-3">
        Q2.3 - Counter Component
      </h1>
      <p className="text-center mb-4">
        Counter with Increment, Decrement and Reset
      </p>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <Counter />
        </div>
      </div>
    </div>
  )
}

export default Q2_3
