import ProductList from './components/ProductList'

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import PrivateRoute from './components/PrivateRoute'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/test-products" element={<ProductList />} />
        <Route path="/" element={<Navigate to="/products" />} />
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
