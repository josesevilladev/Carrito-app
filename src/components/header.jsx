import { useState, useContext } from 'react'
import '../styles/App.css';
import { useFilters } from './filters';
import { CartContext } from "../FiltersContext";

export function Header(){
  const { filters, setFilters } = useFilters()
  const [select, setSelect] = useState(false)
 

  const { carrito, clearCart } = useContext(CartContext) // ✅ ahora carrito

  return( 
    <header> 
      <h1>Tienda Online</h1>

      {/* filtros */}
      <div className="filters">
        <p>Precio máximo: {filters.maxPrice}$</p>
        <input
          type="range"
          value={filters.maxPrice}
          min={0}
          max={500}
          onChange={(e) =>
            setFilters({
              ...filters,
              maxPrice: Number(e.target.value)
            })
          }
        />
      </div>

      {/* carrito button */}
      <button 
        className='pulsadorCarrito' 
        onClick={() => setSelect(!select)}
      >
        🛒 ({carrito.length})
      </button>

      <aside className={`carrito ${select ? 'open' : ''}`}>
        <button 
          className='closeCarrito' 
          onClick={() => setSelect(false)}
        >
          ✕
        </button>

        <h2>Carrito</h2>
        <button onClick={clearCart}>Vaciar carrito</button>

        <ul>
          {carrito.map(product => (
            <li key={product.id}>
              <img src={product.foto} alt={product.nombre} style={ {width : 300, height: 300}} />
              <div>
                <h3>{product.nombre}</h3>
                <h4>Cantidad: {product.cantidad}</h4>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </header> 
  ) 
}