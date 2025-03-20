import React, { useState } from 'react'
import '../style/signup.css'
import '../style/todoSection.css'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Signup() {
  const [name, setName] = useState()
  const [password, serPassword] = useState()
  const [email, setEmail] = useState()
  const [phone, setPhone] = useState()
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    axios.post('http://localhost:5000/register', { name, password, email, phone })
      .then((result) => {
        console.log(result)
        navigate('/')
      })
      .catch(err => console.log(err))
  }
  return (
    <div className='signup'>
      <form action="" className='signup'>
        <h2>Sign up</h2>
        <input type="text" placeholder='username:' onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder='password:' onChange={(e) => serPassword(e.target.value)} />
        <input type="email" placeholder='email:' onChange={(e) => setEmail(e.target.value)} />
        <input type='tel' placeholder='phone:' onChange={(e) => setPhone(e.target.value)} />
        <NavLink><button type='submit' onClick={() => handleSubmit()} className="btn">sign in</button></NavLink>
      </form>
    </div>
  )
}

export default Signup