import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './component/Navbar'
import Todomain from './component/Todomain'
import Compleate from './pages/Compleate'
import Urjent from './pages/Urjent'
import About from './pages/Aboutus'
import Pending from './pages/Pending'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  const [sidebar, showSidebar] = useState(false);
  return (
    <>
      <Navbar sidebar={sidebar} showSidebar={showSidebar} />
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Signup />} />
        <Route path='/home' element={<Todomain sidebar={sidebar} />} />
        <Route path='/completed' element={<Compleate sidebar={sidebar} />} />
        <Route path='/about' element={<About sidebar={sidebar} />} />
        <Route path='/pending' element={<Pending sidebar={sidebar} />} />
        <Route path='/urjent' element={<Urjent sidebar={sidebar} />} />
        <Route path='/profile' element={<Profile sidebar={sidebar} />} />
      </Routes>
    </>
  )
}

export default App
