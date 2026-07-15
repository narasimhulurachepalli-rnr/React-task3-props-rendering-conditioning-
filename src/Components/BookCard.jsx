import React from 'react'


const BookCard = ({Title,Author,Price,Category}) =>{
  return (
    <div>
        <h1>Title:{Title}</h1>
        <p>Author:{Author}</p>
        <p>Price:{Price}</p>
        <p>Category:{Category}</p>
        
      
    </div>
  )
}

export default BookCard
