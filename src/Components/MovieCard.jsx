import React from 'react'

const MovieCard = ({ Title, Poster, Rating, Genre }) => {
  return (
    <div>
      <h1>{Title}</h1>
      <img src={Poster} alt={Title} width="150" />
      <p>Genre: {Genre}</p>
      <p>Rating: {Rating}</p>

      {Rating > 8.5 && <h3>🎬 Blockbuster</h3>}
    </div>
  )
}

export default MovieCard