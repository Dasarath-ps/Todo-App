import React from 'react'
import { NavLink } from 'react-router-dom'
import todoImage from '../../images/todo-login-image.jpg'
import '../style/login.css'
import '../style/todoSection.css'
function Login() {
  return (
    <div className='login-container'>
      <img src={todoImage} alt="" />
      <div className="content">

        <input type="text" className="username" placeholder='username:' />
        <input type="text" className='password' placeholder='password:' />
        <NavLink>forgot password</NavLink>
        <div className="buttons">
          <button className="btn">login</button>
          <button className="btn">sign up</button>
        </div>
      </div>


    </div>
  )
}

export default Login