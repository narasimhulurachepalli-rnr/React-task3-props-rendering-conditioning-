import React from 'react'

const RestaurantCard = ({ Name, IsOpen }) => {
  return (
    <div>
      <h1>{Name}</h1>

      <h3>
        {IsOpen ? "🟢 Open Now" : "🔴 Closed"}
      </h3>
    </div>
  )
}

export default RestaurantCard