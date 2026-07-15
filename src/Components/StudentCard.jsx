import React from 'react'

const StudentCard = ({ Name, Marks }) => {
  return (
    <div>
      <h1>Name: {Name}</h1>
      <p>Marks: {Marks}</p>

      {Marks > 90 && <h3>🏆 Topper</h3>}
    </div>
  )
}

export default StudentCard