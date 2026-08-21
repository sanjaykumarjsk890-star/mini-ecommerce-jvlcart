import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetail from './pages/ProductDetail';
import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cart from './pages/Cart';

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className="App">
      <Router>

        <div>
          <ToastContainer theme="dark" position="top-center" />

          <Header cartItems={cartItems} />

          <Routes>

            {/* Login Page */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />

            {/* Register Page */}
            <Route path="/register" element={<Register />} />

            {/* Home Page */}
            <Route path="/home" element={<Home />} />
            <Route path="/search" element={<Home />} />

            {/* Product Details */}
            <Route
              path="/product/:id"
              element={
                <ProductDetail
                  cartItems={cartItems}
                  setCartItems={setCartItems}
                />
              }
            />

            {/* Cart */}
            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  setCartItems={setCartItems}
                />
              }
            />

          </Routes>
        </div>

      </Router>

      <Footer />
    </div>
  );
}

export default App;