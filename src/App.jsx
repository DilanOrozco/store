import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ProductContext from './context/productContext'
import Products from './products'
import './App.css'

function App() {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  useEffect(()=>{
    console.log(`Total de productos a cambiando a ${totalProducts}`);
    if(totalProducts > 0){
      document.title = `(${totalProducts}) productos en el carrito`;
    }
    else{
      document.title = "Tienda de productos";
    }
  }, [totalProducts])
  return (
    <>
      <ProductContext.Provider value={{ totalProducts, setTotalProducts, totalPrice, setTotalPrice }}>
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-6">Tienda de productos</h1>
          <p className="text-xl mb-4">Total de productos en el carrito: {totalProducts}</p>
          <p className="text-xl mb-6">Precio total: ${totalPrice}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Products productName="leche" productPrice={12} />
            <Products productName="carne" productPrice={25} />
            <Products productName="panela" productPrice={15} />
          </div>
        </div>
      </ProductContext.Provider>
    </>
  )
}

export default App
