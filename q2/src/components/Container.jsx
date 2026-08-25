function Container({ children }) {

  return (
    <div className="card shadow p-4 mb-4">

      <h4 className="text-primary mb-3">
        Student Information
      </h4>

      {children}

    </div>
  )
}

export default Container
