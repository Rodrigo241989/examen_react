import { Link } from "react-router-dom"

function Inicio() {
  return (
    <div>
      <h1>Examen - Programacion de Componentes</h1>
      <p>Trabajo con tres ejercicios usando React.</p>

      <div className="row mt-4">
        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Ejercicio 1</h5>
              <p className="card-text">Carrito de productos con comunicacion padre-hijo.</p>
              <Link to="/ejercicio1" className="btn btn-primary">Ver</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Ejercicio 2</h5>
              <p className="card-text">Formulario con validaciones y guardado de datos.</p>
              <Link to="/ejercicio2" className="btn btn-primary">Ver</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Ejercicio 3</h5>
              <p className="card-text">Estilos con Bootstrap, login y subida de imagenes.</p>
              <Link to="/ejercicio3" className="btn btn-primary">Ver</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Inicio
