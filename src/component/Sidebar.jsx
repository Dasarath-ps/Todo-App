import React, { useState } from 'react'
function Sidebar({ show }) {
  console.log(show);
  return (
    <div>
      <div className={show ? "sidebar" : "sidebarActive"}>hello</div>
    </div>
  )
}

export default Sidebar