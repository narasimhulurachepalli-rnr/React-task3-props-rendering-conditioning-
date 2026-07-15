import React from 'react'

const Dashboard = () => {

  const role = "Admin";

  return (
    <div>
      <h1>{role === "Admin" ? "Admin Panel" : "User Dashboard"}</h1>
    </div>
  )
}

export default Dashboard