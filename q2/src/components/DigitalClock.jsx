import { useEffect, useState } from 'react'

function DigitalClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  return (
    <div className="container mt-5">
      <div className="card shadow p-5 text-center">
        <h2 className="mb-4">Q5 - Digital Clock</h2>

        <h1 className="display-3 text-primary">
          {time.toLocaleTimeString()}
        </h1>

        <p className="text-muted">
          {time.toLocaleDateString()}
        </p>
      </div>
    </div>
  )
}

export default DigitalClock