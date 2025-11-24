import React, { useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import HomePage from './assets/Pages/HomePage.jsx'
import CartSummary from './assets/Components/CartSummary.jsx'
import Navbar from './assets/Components/Navbar.jsx'


function App() {
 const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);  

const handleDeleteItem = (productId) => {
    const updatedCart = cart.filter(item => item.productId !== productId);
    setCart(updatedCart);
    console.log("deleted item with productId:", productId);
  
  };
  const handleAddToCart = (product, quantity) => {
    const existingItemIndex = cart.findIndex(item => item.productId === product.productId);
    if (existingItemIndex > -1) {
      const updatedCart = cart.map((item, index) => (index === existingItemIndex
        ? { ...item, quantity: item.quantity + quantity }
        : item
      ));
      setCart(updatedCart);
    } else {
    setCart(prevCart => [...prevCart, { ...product, quantity: quantity }]);  }
  }
  // const Layout = ({ children }) => (
  //   <>
  //     <Navbar />
  //     <div className='container mt-4'>
  //       {children}
  //     </div>
  //   </>
  // );

  return (
    <>


      <Router>
        <Routes>
          <Route path='' element={<HomePage onAddToCart={handleAddToCart} cartItems={cart} />}></Route>

          <Route path='/Home' element={<HomePage onAddToCart={handleAddToCart} cartItems={cart}  />}></Route>
          <Route path='/cart' element={<CartSummary cartItems={cart}  handleDeleteItem={handleDeleteItem}  />}></Route>


        </Routes>

      </Router>

    </>
  )
}

export default App
