// Componente hijo. Recibe un producto por props y muestra un boton.
// Cuando aprieto el boton aviso al padre con la funcion onAgregar (callback)
function Producto({ producto, onAgregar }) {
  return (
    <div className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <strong>{producto.nombre}</strong>
          <p className="mb-0">${producto.precio}</p>
        </div>
        <button
          className="btn btn-success"
          onClick={() => onAgregar(producto)}
        >
          Agregar
        </button>
      </div>
    </div>
  )
}

export default Producto
