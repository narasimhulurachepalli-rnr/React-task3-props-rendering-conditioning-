import React from 'react'

const Student = ({ Name, Age, Course }) => {
  return (
    <div>
      <h1>Name: {Name}</h1>
      <p>Age: {Age}</p>
      <p>Course: {Course}</p>
    </div>
  )
}

export default Student