import React, { useState } from "react"

// Login simple. Compruebo usuario y clave.
// Para el ejemplo dejo un usuario fijo: admin / 1234
function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("")
  const [clave, setClave] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (usuario === "admin" && clave === "1234") {
      setError("")
      onLogin(usuario)
    } else {
      setError("Usuario o clave incorrectos")
    }
  }

  return (
    <div className="row">
      <div className="col-md-5">
        <div className="card">
          <div className="card-body">
            <h4>Iniciar sesion</h4>
            <p className="text-muted">Usuario: admin / Clave: 1234</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Usuario</label>
                <input
                  type="text"
                  className="form-control"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Clave</label>
                <input
                  type="password"
                  className="form-control"
                  value={clave}
                  onChange={(e) => setClave(e.target.value)}
                />
              </div>

              {error !== "" && (
                <div className="alert alert-danger">{error}</div>
              )}

              <button type="submit" className="btn btn-primary">Entrar</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
