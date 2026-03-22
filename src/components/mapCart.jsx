import { useContext } from 'react'
import products from "../moks/products.json";
import { useFilters } from './filters';
import { CartContext } from "../FiltersContext";

export function MapCart() {

  const {  addToCart } = useContext(CartContext); // ✅ TODO del context
  const { filters } = useFilters();

  const filteredProducts = products.products.filter(
    product => product.precio <= filters.maxPrice
  );

  return (
    <ul>
      {filteredProducts.map(product => (
        <li key={product.id}>
          <h3>{product.nombre}</h3>
          <p>{product.precio}$</p>
          <img src={product.foto} alt={product.nombre} width={100} />

          <button onClick={() => addToCart(product)}>
            +
          </button>
        </li>
      ))}
    </ul>
  );
}