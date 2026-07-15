import React from 'react'

const Login = () => {

  const isLoggedIn = true;

  return (
    <div>
      <h1>{isLoggedIn ? "Login Successful" : "Please Login"}</h1>
    </div>
  )
}

export default Login