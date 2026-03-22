import { Header } from './components/header';
import { MapCart } from './components/mapCart';
import { useEffect, useContext } from 'react';
import { CartContext } from "./FiltersContext";


import './styles/App.css';


function App() {
 const { carrito } = useContext(CartContext);
  useEffect(()=>{
  localStorage.setItem("keyCarrito",JSON.stringify(carrito))
  
  }, [carrito])



  return (
    <>
      <Header  />
      <div className="container">
        <MapCart />
      </div>
    </>
  );
}

export default App;