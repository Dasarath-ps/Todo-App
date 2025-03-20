import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import todoImage from '../../images/todo-login-image.jpg'
import '../style/login.css'
import '../style/todoSection.css'
import axios from 'axios'
function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState();
  const [password, setPassword] = useState();
  const handleSubmit = () => {
    axios.post('http://localhost:5000/', { name, password })
      .then((res) => {
        console.log(res.data);
        if (res.data === 'sucsses') {
          navigate('/home')
        }
      }).catch((err) => console.log(err))
  }
  return (
    <div className='login-container'>
      <img src={todoImage} alt="" />
      <form action="" className='content'>
        <input type="text" className="username" placeholder='username:' onChange={(e) => setName(e.target.value)} />
        <input type="text" className='password' placeholder='password:' onChange={(e) => { setPassword(e.target.value) }} />
        <NavLink>forgot password</NavLink>
        <div className="buttons">
          <NavLink><button className="btn" onClick={() => handleSubmit()}>login</button></NavLink>
          <button onClick={() => navigate('/register')} className="btn">sign up</button>
        </div>
      </form>



    </div>
  )
}

export default Login