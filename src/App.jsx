import React, { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Todomain from './component/Todomain'

function App() {
  const [sidebar, showSidebar] = useState(false);
  return (
    <>
      <Navbar sidebar={sidebar} showSidebar={showSidebar} />
      <Todomain sidebar={sidebar} />
    </>
  )
}

export default App
