import React from 'react'
import { NavLink } from 'react-router-dom';
import '../style/sidebar.css'
function Sidebar({ sidebar }) {
  return (
    <div className={sidebar ? "sidebar" : "sidebar active"}>
      <NavLink to={'/home'}><h2>Home</h2></NavLink>
      <NavLink to={'/completed'}><h2>Completed</h2></NavLink>
      <NavLink to={'/pending'}><h2>Pending</h2></NavLink>
      <NavLink to={'/urjent'}><h2>Urjent</h2></NavLink>
      <NavLink to={'/about'}><h2>About us</h2></NavLink>
      <NavLink to={'/profile'}><h2>Profile</h2></NavLink>
      <div className="buttons">
        <button className="btn">Logout</button>
      </div>
    </div>
  )
}

export default Sidebar