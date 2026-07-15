import React from 'react'

const JobCard = ({ Company, Type }) => {
  return (
    <div>
      <h1>{Company}</h1>

      <h3>
        {Type === "Remote" ? "🏠 Remote" : "🏢 On-site"}
      </h3>
    </div>
  )
}

export default JobCard