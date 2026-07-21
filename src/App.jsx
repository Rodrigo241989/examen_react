import { Routes, Route, Link } from "react-router-dom"
import Ejercicio1 from "./ejercicio1/Ejercicio1"
import Ejercicio2 from "./ejercicio2/Ejercicio2"
import Ejercicio3 from "./ejercicio3/Ejercicio3"
import Inicio from "./Inicio"
import "./App.css"

function App() {
  return (
    <div>
      {/* Barra de navegacion para movernos entre los 3 ejercicios */}
      <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">Examen React</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/ejercicio1">Ejercicio 1</Link>
          <Link className="nav-link" to="/ejercicio2">Ejercicio 2</Link>
          <Link className="nav-link" to="/ejercicio3">Ejercicio 3</Link>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/ejercicio1" element={<Ejercicio1 />} />
          <Route path="/ejercicio2" element={<Ejercicio2 />} />
          <Route path="/ejercicio3" element={<Ejercicio3 />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
