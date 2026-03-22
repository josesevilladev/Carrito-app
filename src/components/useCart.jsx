import { useState } from "react";

export function useCart() {
 const [carrito, setCarrito] = useState(() => {
  const data = localStorage.getItem("keyCarrito");
  return data ? JSON.parse(data) : [];
});
 

  const addToCart = (product) => {
    setCarrito(prevCarrito => {
      const existing = prevCarrito.find(
        p => p.id === product.id
      );

      if (existing) {
        return prevCarrito.map(p =>
          p.id === product.id
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      }else{

      return [
        ...prevCarrito,
        { ...product, cantidad: 1 }
      ];
    }
    });
  
  };

  const clearCart = () => setCarrito([]);

  return { carrito, addToCart, clearCart };
}