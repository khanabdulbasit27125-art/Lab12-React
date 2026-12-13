
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Checkout() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem('cart') || '[]')
  )

  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const placeOrder = () => {
    if (cart.length === 0) return

    const order = {
      id: Date.now(),
      items: cart,
      total: total,
      status: 'Confirmed'
    }

    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    localStorage.setItem('orders', JSON.stringify([...orders, order]))

    localStorage.setItem('cart', JSON.stringify([]))
    setCart([])
    setMessage('Order Placed Successfully!')
  }

  return (
    <div className="container">
      <h2>Checkout</h2>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - PKR {item.price}
        </p>
      ))}

      <h3>Total Amount: PKR {total}</h3>

      <button onClick={placeOrder} disabled={cart.length === 0}>
        Place Order (Mock Payment)
      </button>

      {message && (
        <div>
          <h3>{message}</h3>
          <button onClick={() => navigate('/orders')}>
            View Orders
          </button>
        </div>
      )}
    </div>
  )
}

export default Checkout
