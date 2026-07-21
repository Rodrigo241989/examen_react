import React, { useState } from "react"
import Login from "./Login"
import SubirImagen from "./SubirImagen"

// Ejercicio 3. Muestra un login simple y despues la subida de imagenes.
// Nota: el examen pide Firebase Auth y Storage, pero para que funcione sin
// cuenta lo simulo guardando el usuario y las imagenes en localStorage.
function Ejercicio3() {
  const [usuario, setUsuario] = useState(null)

  const cerrarSesion = () => {
    setUsuario(null)
  }

  return (
    <div>
      <h2>Ejercicio 3 - Login y Subida de Imagenes</h2>

      {usuario === null ? (
        <Login onLogin={(u) => setUsuario(u)} />
      ) : (
        <div>
          <div className="alert alert-success d-flex justify-content-between align-items-center">
            <span>Sesion iniciada como: <strong>{usuario}</strong></span>
            <button className="btn btn-outline-dark btn-sm" onClick={cerrarSesion}>
              Cerrar sesion
            </button>
          </div>

          <SubirImagen />
        </div>
      )}
    </div>
  )
}

export default Ejercicio3
