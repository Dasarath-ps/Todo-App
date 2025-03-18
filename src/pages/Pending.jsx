import React from 'react'
import Sidebar from '../component/Sidebar'

function Pending({ sidebar }) {
  console.log(sidebar);
  return (
    <>
      <Sidebar sidebar={sidebar} />
      <div>Pending</div>
    </>
  )
}

export default Pending