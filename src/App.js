import React, { useState, useEffect } from "react";
import Footer from './components/footer';
import Navbar from "./components/navbar";
import Home from "./pages/home";
import Cart from "./pages/carts";
import ProductDetails from "./pages/productsdetails";
import Checkout from "./pages/checkout";
import About from "./pages/about";
import Contact from "./pages/contact";
import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    let savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const addToCart = (product) => {
    let updatedCart = [...cart];

    let item = updatedCart.find(p => p.id === product.id);

    if (item) {
      item.quantity += 1;
    } else {
      updatedCart.push({ ...product, quantity: 1 });
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

  };

  // Inside App.js
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={<Cart cartItems={cart} removeFromCart={removeFromCart} />}
          />
          <Route path="/checkout" element={<Checkout cart={cart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;