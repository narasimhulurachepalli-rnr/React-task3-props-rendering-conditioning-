import React from 'react'

const ProfileCard = ({ Image, Name, Role, Location, Verified }) => {
  return (
    <div>
      <img src={Image} alt={Name} width="120" />

      <h1>{Name}</h1>
      <p>{Role}</p>
      <p>{Location}</p>

      {Verified && <h3>✔ Verified User</h3>}
    </div>
  )
}

export default ProfileCard