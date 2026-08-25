import { useState } from 'react'

function Todo() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])

  const addTask = () => {
    if (task.trim() === '') {
      return
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ])

    setTask('')
  }

  const deleteTask = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    )
  }

  const toggleTask = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed
            }
          : todo
      )
    )
  }

  return (
    <div className="container mt-5">

      <div className="card shadow p-4 mx-auto"
        style={{ maxWidth: '600px' }}>

        <h2 className="text-center mb-4">
          To Do App
        </h2>

        <div className="input-group mb-4">

          <input
            type="text"
            className="form-control"
            placeholder="Enter task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button
            className="btn btn-primary"
            onClick={addTask}
          >
            Add
          </button>

        </div>

        <ul className="list-group">

          {todos.length === 0 ? (
            <li className="list-group-item text-center">
              No tasks available
            </li>
          ) : (

            todos.map((todo) => (

              <li
                key={todo.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >

                <span
                  onClick={() => toggleTask(todo.id)}
                  style={{
                    cursor: 'pointer',
                    textDecoration: todo.completed
                      ? 'line-through'
                      : 'none'
                  }}
                >
                  {todo.text}
                </span>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(todo.id)}
                >
                  Delete
                </button>

              </li>

            ))
          )}

        </ul>

      </div>

    </div>
  )
}

export default Todo