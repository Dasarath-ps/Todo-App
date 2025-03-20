import React, { useEffect, useState } from 'react'
import Sidebar from '../component/Sidebar'
import '../style/profile.css'
import axios from 'axios'
function Profile({ sidebar }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/profile')
      .then((res) => {
        setUser(res.data)
      }).catch((err) => console.log(err))
  }, [])

  return (
    <>
      <Sidebar sidebar={sidebar} />
      <div className='profile-container'>
        <label htmlFor="">{user ? user[0].name : 'Name'}</label>
        <label htmlFor="">{user ? user[0].password : 'Password'}</label>
        <label htmlFor="">{user ? user[0].email : 'Email'}</label>
        <label htmlFor="">{user ? user[0].phone : 'Phone'}</label>
        <button className="btn">Edit</button>
      </div>
    </>
  )
}

export default Profile