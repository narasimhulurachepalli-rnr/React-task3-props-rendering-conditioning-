import React from 'react'

const Age = () => {

  const age = 20;

  return (
    <div>
      <h2>{age >= 18 ? "Adult" : "Minor"}</h2>
    </div>
  )
}

export default Age