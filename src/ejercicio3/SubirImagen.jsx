import React, { useState, useEffect } from "react"

// Subida de imagenes. Guardo las imagenes en localStorage en formato base64.
// (Reemplaza a Firebase Storage para que funcione sin cuenta)
function SubirImagen() {
  const [imagenes, setImagenes] = useState([])

  useEffect(() => {
    const guardadas = localStorage.getItem("imagenes")
    if (guardadas) {
      setImagenes(JSON.parse(guardadas))
    }
  }, [])

  const handleImagen = (e) => {
    const archivo = e.target.files[0]
    if (!archivo) return

    // Convierto la imagen a base64 para poder guardarla
    const lector = new FileReader()
    lector.onloadend = () => {
      const nuevas = [...imagenes, lector.result]
      setImagenes(nuevas)
      localStorage.setItem("imagenes", JSON.stringify(nuevas))
    }
    lector.readAsDataURL(archivo)
  }

  const borrar = (index) => {
    const nuevas = imagenes.filter((img, i) => i !== index)
    setImagenes(nuevas)
    localStorage.setItem("imagenes", JSON.stringify(nuevas))
  }

  return (
    <div>
      <h4>Subir imagenes</h4>
      <div className="mb-3">
        <input
          type="file"
          className="form-control"
          accept="image/*"
          onChange={handleImagen}
        />
      </div>

      <div className="row">
        {imagenes.length === 0 ? (
          <p>No hay imagenes subidas</p>
        ) : (
          imagenes.map((img, i) => (
            <div className="col-md-3 mb-3" key={i}>
              <div className="card">
                <img src={img} className="card-img-top" alt="subida" />
                <div className="card-body p-2">
                  <button
                    className="btn btn-danger btn-sm w-100"
                    onClick={() => borrar(i)}
                  >
                    Borrar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default SubirImagen
