import React from 'react'
import Sidebar from '../component/Sidebar'

function Profile({ sidebar }) {
  return (
    <>
      <Sidebar sidebar={sidebar} />
      <div>Profile</div>
    </>
  )
}

export default Profile