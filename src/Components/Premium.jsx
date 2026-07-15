import React from 'react'

const Premium = () => {

  const isPremium = true;

  return (
    <div>
      {isPremium && <h2>⭐ Premium Badge</h2>}
    </div>
  )
}

export default Premium