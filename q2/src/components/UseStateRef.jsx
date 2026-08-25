import { useRef, useState } from 'react'

function UseStateRef() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)

  const inputRef = useRef(null)

  const focusInput = () => {
    inputRef.current.focus()
  }

  const clearInput = () => {
    setName('')
    inputRef.current.focus()
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Q4 - useState and useRef</h2>

      <div className="card p-4 shadow">
        <h4>useState Example</h4>

        <div className="mb-3">
          <label className="form-label">Enter Your Name</label>
          <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" />
        </div>

        <h5 className="mt-3">
          Hello, {name || 'Guest'}!
        </h5>

        <hr />

        <h4>Counter using useState</h4>

        <h3>{count}</h3>

        <button className="btn btn-success me-2" onClick={() => setCount(count + 1)} >
          Increment
        </button>

        <button className="btn btn-danger me-2" onClick={() => setCount(count - 1)} >
          Decrement
        </button>

        <button className="btn btn-secondary" onClick={() => setCount(0)}>
          Reset
        </button>

        <hr />

        <h4>useRef Example</h4>

        <input ref={inputRef} type="text" className="form-control mb-3" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter something"/>
        <button className="btn btn-primary me-2" onClick={focusInput}>
          Focus Input
        </button>

        <button className="btn btn-warning" onClick={clearInput}>
          Clear Input
        </button>
      </div>
    </div>
  )
}

export default UseStateRef