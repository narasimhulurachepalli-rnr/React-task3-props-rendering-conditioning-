import React from 'react'

const CourseCard = ({ Course, Trainer, Duration, Fee, SeatsFull }) => {
  return (
    <div>
      <h1>{Course}</h1>
      <p>Trainer: {Trainer}</p>
      <p>Duration: {Duration}</p>
      <p>Fee: ₹{Fee}</p>

      <h3>
        {SeatsFull ? "Enrollment Closed" : "Seats Available"}
      </h3>
    </div>
  )
}

export default CourseCard