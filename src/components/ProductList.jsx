
import { useState } from 'react'

function ProductList() {
  const [search, setSearch] = useState('')

  const products = [
    { id: 1, name: 'Laptop', price: 85000 },
    { id: 2, name: 'Mobile', price: 45000 },
    { id: 3, name: 'Headphones', price: 3500 }
  ]

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2>Product List</h2>

      <input
        type="text"
        placeholder="Search Products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: PKR {product.price}</p>
        </div>
      ))}
    </div>
  )
}

export default ProductList
