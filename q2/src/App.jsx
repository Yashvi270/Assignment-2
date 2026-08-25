import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Q2Home from './pages/Q2Home'
import Q1 from './pages/q1'
import Q2_2 from './pages/q2'
import Q2_3 from './pages/q3'
import Q4 from './pages/q4'
import Q5 from './pages/q5'
import Q6 from './pages/q6'
import Q7 from './pages/q7'
import Q8 from './pages/q8'
import Q9 from './pages/q9'

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar navbar-dark bg-dark">
        <div className="container">

          <Link className="navbar-brand" to="/">
            Assignment 2 - Q2
          </Link>

          <div>
            <Link className="btn btn-outline-light" to="/q2/1">
              Q2.1
            </Link>
          </div>

          <Link className="btn btn-outline-light ms-2" to="/q2/2">
           Q2.2
          </Link>
          
          <Link className="btn btn-outline-light ms-2" to="/q2/3">
          Q2.3
          </Link>

          <Link className="btn btn-outline-light ms-2" to="/q2/4">
          Q2.4
          </Link>

          <Link className="btn btn-outline-light ms-2" to="/q2/5">
           Q2.5
          </Link>

          <Link className="btn btn-outline-light ms-2" to="/q2/6">
            Q2.6
          </Link>

          <Link className="btn btn-outline-light ms-2" to="/q2/7">
            Q2.7
          </Link>

          <Link className="btn btn-outline-light ms-2" to="/q2/8">
            Q2.8
          </Link>
          
          <Link className="btn btn-outline-light ms-2" to="/q2/9">
            Q2.9
          </Link>

        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Q2Home />}
        />

        <Route
          path="/q2/1"
          element={<Q1 />}
        />

        <Route
          path="/q2/2"
          element={<Q2_2 />}
        />

        <Route
          path='/q2/3'
          element={<Q2_3/>}
        />

        <Route
          path="/q2/4"
          element={<Q4 />}
        />

        <Route
          path="/q2/5"
          element={<Q5 />}
        />

        <Route
          path="/q2/6"
          element={<Q6 />}
        />

        <Route
          path="/q2/7"
          element={<Q7 />}
        />

        <Route
          path="/q2/8"
          element={<Q8 />}
        />

        <Route
          path="/q2/9"
          element={<Q9 />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
