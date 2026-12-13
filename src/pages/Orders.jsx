
function Orders() {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]')

  return (
    <div className="container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div className="product" key={order.id}>
            <h3>Order ID: {order.id}</h3>
            <p>Total: PKR {order.total}</p>
            <p>Status: {order.status}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default Orders
