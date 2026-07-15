import React from 'react'

const ProductCard = ({ Name, Price, OnSale }) => {
  return (
    <div>
      <h1>{Name}</h1>
      <p>Price: ₹{Price}</p>

      {OnSale && <h3>🔥 Sale Badge</h3>}
    </div>
  )
}

export default ProductCard