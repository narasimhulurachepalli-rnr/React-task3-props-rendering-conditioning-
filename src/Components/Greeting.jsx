import React from 'react'

const Greeting = () => {

  const hour = new Date().getHours();

  return (
    <div>
      <h1>
        {
          hour < 12
            ? "Good Morning"
            : hour < 18
            ? "Good Afternoon"
            : "Good Evening"
        }
      </h1>
    </div>
  )
}

export default Greeting