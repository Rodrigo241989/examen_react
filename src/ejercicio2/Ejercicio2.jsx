import React, { useState, useEffect, useRef } from "react"
import SimpleReactValidator from "simple-react-validator"

// Formulario con validaciones. Los datos se guardan en localStorage.
// (En vez de Firebase Firestore uso localStorage para que funcione sin cuenta)
function Ejercicio2() {
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [telefono, setTelefono] = useState("")
  const [registros, setRegistros] = useState([])

  // El validador se guarda con useRef para que no se pierda entre renders
  const validator = useRef(new SimpleReactValidator({
    messages: {
      required: "Este campo es obligatorio",
      email: "El correo no es valido",
      numeric: "Solo se permiten numeros"
    }
  }))

  // Para forzar que se muestren los mensajes de error
  const [, actualizar] = useState(0)

  // Al cargar leo lo que ya estaba guardado en localStorage
  useEffect(() => {
    const guardado = localStorage.getItem("registros")
    if (guardado) {
      setRegistros(JSON.parse(guardado))
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validator.current.allValid()) {
      const nuevo = { nombre, email, telefono }
      const lista = [...registros, nuevo]

      setRegistros(lista)
      localStorage.setItem("registros", JSON.stringify(lista))

      // Limpio el formulario y reinicio el validador
      setNombre("")
      setEmail("")
      setTelefono("")
      validator.current = new SimpleReactValidator({
        messages: {
          required: "Este campo es obligatorio",
          email: "El correo no es valido",
          numeric: "Solo se permiten numeros"
        }
      })
      actualizar(n => n + 1)
    } else {
      validator.current.showMessages()
      actualizar(n => n + 1)
    }
  }

  return (
    <div>
      <h2>Ejercicio 2 - Formulario con Validaciones</h2>

      <div className="row">
        <div className="col-md-6">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                onBlur={() => validator.current.showMessageFor("nombre")}
              />
              <span className="text-danger">
                {validator.current.message("nombre", nombre, "required")}
              </span>
            </div>

            <div className="mb-3">
              <label className="form-label">Correo</label>
              <input
                type="text"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => validator.current.showMessageFor("email")}
              />
              <span className="text-danger">
                {validator.current.message("email", email, "required|email")}
              </span>
            </div>

            <div className="mb-3">
              <label className="form-label">Telefono</label>
              <input
                type="text"
                className="form-control"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                onBlur={() => validator.current.showMessageFor("telefono")}
              />
              <span className="text-danger">
                {validator.current.message("telefono", telefono, "required|numeric")}
              </span>
            </div>

            <button type="submit" className="btn btn-primary">Guardar</button>
          </form>
        </div>

        <div className="col-md-6">
          <h4>Registros guardados</h4>
          {registros.length === 0 ? (
            <p>Todavia no hay registros</p>
          ) : (
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Telefono</th>
                </tr>
              </thead>
              <tbody>
                {registros.map((r, i) => (
                  <tr key={i}>
                    <td>{r.nombre}</td>
                    <td>{r.email}</td>
                    <td>{r.telefono}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default Ejercicio2
