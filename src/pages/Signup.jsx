import React from 'react'
import '../style/signup.css'
import '../style/todoSection.css'

function Signup() {
  return (
    <div className='signup'>
      <h2>Sign up</h2>
      <input type="text" placeholder='username:' />
      <input type="text" placeholder='password:' />
      <input type="email" placeholder='email:' />
      <input type='tel' placeholder='phone:' />
      <button className="btn">sign in</button>
    </div>
  )
}

export default Signup