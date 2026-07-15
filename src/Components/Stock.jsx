import React from 'react'

const Stock = () => {

  const inStock = true;

  return (
    <div>
      <h2>{inStock ? "Available" : "Out of Stock"}</h2>
    </div>
  )
}

export default Stock