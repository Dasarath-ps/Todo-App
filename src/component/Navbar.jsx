
import React from 'react'
import icon from '../../icons/close.png'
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
        <img src="https://cdn5.f-cdn.com/contestentries/77858/10372741/53760badd4bc1_thumb900.jpg" alt="" />
      </div>
    </div>
  )
}

export default Navbar