import React from 'react'

const EmployeeCard = ({
  Name,
  Designation,
  Salary,
  Department,
  Experience
}) => {
  return (
    <div>
      <h1>Name: {Name}</h1>
      <p>Designation: {Designation}</p>
      <p>Salary: ₹{Salary}</p>
      <p>Department: {Department}</p>
      <p>Experience: {Experience} Years</p>

      {Experience > 5 && <h3>⭐ Senior Employee</h3>}
    </div>
  )
}

export default EmployeeCard