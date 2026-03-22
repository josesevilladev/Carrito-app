import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { FiltersProvider } from './filters.jsx'
import { CartProvider } from './cart.jsx'

createRoot(document.getElementById('root')).render(
  <CartProvider>
    <FiltersProvider>
      <App />
    </FiltersProvider>
  </CartProvider>
)