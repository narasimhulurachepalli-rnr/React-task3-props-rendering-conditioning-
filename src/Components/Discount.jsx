import React from 'react'

const Discount = () => {

  const discount = 20;

  return (
    <div>
      {discount > 0 && <h2>{discount}% Discount</h2>}
    </div>
  )
}

export default Discount