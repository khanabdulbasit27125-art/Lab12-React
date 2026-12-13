
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Products() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart') || '[]')
  )

  const navigate = useNavigate()

  const products = [
    { id: 1, name: 'Laptop', price: 85000 },
    { id: 2, name: 'Mobile', price: 45000 },
    { id: 3, name: 'Headphones', price: 3500 },
    { id: 4, name: 'Keyboard', price: 2500 }
  ]

  const addToCart = (product) => {
    const updatedCart = [...cart, product]
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
    alert('Product Added to Cart!')
  }

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="container">
      <h2>Our Products</h2>

      <button onClick={() => navigate('/cart')}>
        View Cart ({cart.length})
      </button>

      <button onClick={logout}>Logout</button>

      <div className="products">
        {products.map((product) => (
          <div className="product" key={product.id}>
            <h3>{product.name}</h3>
            <p>Price: PKR {product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
