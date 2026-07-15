import React from 'react'

const Result = () => {

  const marks = 75;

  return (
    <div>
      <h2>{marks >= 35 ? "Pass" : "Fail"}</h2>
    </div>
  )
}

export default Result