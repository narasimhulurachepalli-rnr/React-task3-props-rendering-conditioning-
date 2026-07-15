import React from 'react'

const WeatherCard = ({ Weather }) => {
  return (
    <div>
      <h1>{Weather}</h1>

      <h1>
        {Weather === "Sunny"
          ? "☀️"
          : Weather === "Rainy"
          ? "🌧️"
          : "☁️"}
      </h1>
    </div>
  )
}

export default WeatherCard