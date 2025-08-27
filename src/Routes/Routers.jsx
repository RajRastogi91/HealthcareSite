import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Doctor from '../pages/Doctor'
import Home from '../pages/Home'
import Login from '../pages/Login'
import About from '../pages/About'
import Departments from '../pages/Departments'
import Signup from '../pages/Signup'
import Contact from '../pages/Contact'


const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/doctor" element={<Doctor />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/departments" element={<Departments />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default Routers