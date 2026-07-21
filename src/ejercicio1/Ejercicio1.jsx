import React, { Component } from "react"
import Producto from "./Producto"

// Componente padre. Maneja la lista de productos y el carrito.
// Uso componente de clase porque el examen pide usar this.setState({})
class Ejercicio1 extends Component {
  constructor(props) {
    super(props)
    this.state = {
      productos: [
        { id: 1, nombre: "Teclado", precio: 15000 },
        { id: 2, nombre: "Mouse", precio: 8000 },
        { id: 3, nombre: "Monitor", precio: 90000 },
        { id: 4, nombre: "Audifonos", precio: 25000 }
      ],
      carrito: []
    }
  }

  // Esta funcion la paso al hijo por props (comunicacion hijo -> padre)
  agregarAlCarrito = (producto) => {
    this.setState({
      carrito: [...this.state.carrito, producto]
    })
  }

  // Quitar un producto del carrito
  quitarDelCarrito = (index) => {
    const nuevoCarrito = this.state.carrito.filter((item, i) => i !== index)
    this.setState({ carrito: nuevoCarrito })
  }

  // Sumar el total del carrito
  calcularTotal = () => {
    let total = 0
    for (let i = 0; i < this.state.carrito.length; i++) {
      total = total + this.state.carrito[i].precio
    }
    return total
  }

  render() {
    return (
      <div>
        <h2>Ejercicio 1 - Carrito de Compras</h2>

        <div className="row">
          <div className="col-md-7">
            <h4>Productos</h4>
            {/* Recorro los productos con map y le mando cada uno al hijo */}
            {this.state.productos.map((prod) => (
              <Producto
                key={prod.id}
                producto={prod}
                onAgregar={this.agregarAlCarrito}
              />
            ))}
          </div>

          <div className="col-md-5">
            <h4>Carrito</h4>
            {this.state.carrito.length === 0 ? (
              <p>El carrito esta vacio</p>
            ) : (
              <ul className="list-group">
                {this.state.carrito.map((item, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                    {item.nombre} - ${item.precio}
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => this.quitarDelCarrito(index)}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {this.state.carrito.length > 0 && (
              <h5 className="mt-3">Total: ${this.calcularTotal()}</h5>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default Ejercicio1
