
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart') || '[]')
  )

  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index)
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  return (
    <div className="container">
      <h2>Shopping Cart</h2>

      {cart.map((item, index) => (
        <div className="product" key={index}>
          <h3>{item.name}</h3>
          <p>PKR {item.price}</p>
          <button onClick={() => removeItem(index)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: PKR {total}</h3>

      <button onClick={() => navigate('/products')}>
        Continue Shopping
      </button>

      <button
        onClick={() => navigate('/checkout')}
        disabled={cart.length === 0}
      >
        Proceed to Checkout
      </button>
    </div>
  )
}

export default Cart
