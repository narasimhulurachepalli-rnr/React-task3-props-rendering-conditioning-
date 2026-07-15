import React from 'react'

const StudentList = ({ Students }) => {
  return (
    <div>
      {Students.map((student, index) => (
        <div key={index}>
          <h2>Name: {student.Name}</h2>
          <p>Age: {student.Age}</p>
          <p>Course: {student.Course}</p>
        </div>
      ))}
    </div>
  )
}

export default StudentList