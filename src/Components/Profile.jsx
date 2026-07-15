import React from 'react'

const Profile = () => {

  const customImage = true;

  return (
    <div>
      <img
        src={
          customImage
            ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
            : "https://via.placeholder.com/200"
        }
        alt="Profile"
        width="200"
      />
    </div>
  )
}

export default Profile