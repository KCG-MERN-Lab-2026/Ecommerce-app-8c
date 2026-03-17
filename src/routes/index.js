import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import Shop from '../pages/Shop';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import About from '../pages/About';

export default function AppRoutes({ 
  products, 
  cart, 
  onAddToCart, 
  onUpdateQuantity, 
  onRemoveFromCart, 
  onCheckout, 
  onClearCart 
}) {
  return (
    <Routes>
      <Route path="/" element={<Home products={products} onAddToCart={onAddToCart} />} />
      <Route path="/shop" element={<Shop products={products} onAddToCart={onAddToCart} />} />
      <Route path="/cart" element={
        <Cart 
          cart={cart} 
          onUpdateQuantity={onUpdateQuantity} 
          onRemoveFromCart={onRemoveFromCart}
          onCheckout={onCheckout}
        />
      } />
      <Route path="/checkout" element={<Checkout cart={cart} onClearCart={onClearCart} />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}