import { CartContext } from "./FiltersContext";
import { useCart } from "./components/useCart";

export const CartProvider = ({ children }) => {
  const cart = useCart(); // 👈 aquí metes TODA la lógica

  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
};