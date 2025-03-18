
import React from 'react'
import icon from '../../icons/close.png'
import logo from '../../icons/todo-logo.png'
const Navbar = ({ sidebar, showSidebar }) => {
  return (
    <div className='navbar'>
      <div className="menu">
        {/* {
          sidebar ? (
            <img src={icon} />
          ) : ()} */}
        <i onClick={() => {
          showSidebar(!sidebar);
        }} className="ri-menu-line"></i>



      </div>
      <div className="todo-name">
        <img src={logo} alt="" />
        <label id='Todo'>Todo</label>
      </div>
    </div>
  )
}

export default Navbar