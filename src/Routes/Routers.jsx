import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Doctor from '../pages/Doctor'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Review from '../pages/Review'
import Services from '../pages/Services'
import Signup from '../pages/Signup'
import Contact from '../pages/Contact'


const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/doctor" element={<Doctor />} />
      <Route path="/login" element={<Login />} />
      <Route path="/review" element={<Review />} />
      <Route path="/services" element={<Services />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default Routers