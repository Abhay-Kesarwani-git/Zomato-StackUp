import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import '../styles/auth.css'

import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import HomePage from '../HomePage'
import AddFood from '../pages/food-partner/AddFood'
import Profile from '../pages/food-partner/Profile'

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister/>} />
        <Route path="/user/login" element={<UserLogin/>} />

        <Route path="/foodpartner/register" element={<FoodPartnerRegister/>} />
        <Route path="/foodpartner/login" element={<FoodPartnerLogin/>} />

        {/* placeholders left intact for other app routes */}
        <Route path="/user/logout" element={<h1>Home Page</h1>} />
        <Route path="/foodpartner/logout" element={<h1>About Page</h1>} />
        <Route path="/food/addfood" element={<AddFood/>} />
        <Route path="/food" element={<h1>All Foods</h1>} />
        <Route path="/" element={<HomePage/>} />
        <Route path="/food-partner/:id" element={<Profile/>} />

      </Routes>
    </Router>
  )
}

export default AppRoutes
