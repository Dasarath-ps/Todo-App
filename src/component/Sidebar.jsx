import React from 'react'
function Sidebar({ sidebar }) {
  console.log(sidebar);
  return (
    <div className={sidebar ? "sidebar" : "sidebar active"}>
      <h2>Completed</h2>
      <h2>Pending</h2>
      <h2>Urjent</h2>
      <h2>Profile</h2>
      <div className="buttons">
        <button className="btn">Logout</button>
      </div>
    </div>
  )
}

export default Sidebar