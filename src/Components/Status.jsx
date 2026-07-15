import React from 'react'

const Status = () => {

  const isActive = true;

  return (
    <div>
      <h2>{isActive ? "Online" : "Offline"}</h2>
    </div>
  )
}

export default Status