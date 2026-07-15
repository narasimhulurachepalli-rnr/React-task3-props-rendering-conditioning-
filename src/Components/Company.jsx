import React from 'react'

const Company = ({ Company }) => {
  return (
    <div>
      <h1>Name: {Company.Name}</h1>
      <p>Location: {Company.Location}</p>
      <p>Employees: {Company.Employees}</p>
      <p>CEO: {Company.CEO}</p>
    </div>
  )
}

export default Company