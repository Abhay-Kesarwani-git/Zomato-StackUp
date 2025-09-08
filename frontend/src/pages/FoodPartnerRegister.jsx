import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import Video from '../components/Video';

const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target[0].value;
    const businessName = e.target[1].value;
    const email = e.target[2].value;
    const password = e.target[3].value;
    
    if(!fullName || !email || !password){
      alert("Please fill all the fields");
      return;
    }
    console.log(fullName,businessName,email,password);
  const response = await axios.post("https://zomato-stackup-backend.onrender.com/api/auth/foodpartner/register",{
      fullName,
      businessName,
      email,
      password
    },{
      withCredentials : true
    })
    console.log(response.data);
    navigate('/food/addfood');

  }
  return (
    <div className="auth-container">
      <Video/>
      <div className="auth-card">
        <h1 className="auth-title">Partner signup</h1>
        <p className="auth-sub">Register as a food partner</p>

        <form className="auth-form" onSubmit={handleOnSubmit}>
          <label className="field">
            <span className="label">Full name</span>
            <input type="text" placeholder="Owner or manager name" className="input" />
          </label>

          <label className="field">
            <span className="label">Business name</span>
            <input type="text" placeholder="Restaurant / Cloud kitchen" className="input" />
          </label>

          <label className="field">
            <span className="label">Email</span>
            <input type="email" placeholder="business@example.com" className="input" />
          </label>

           <label className="field">
            <span className="label">Password</span>
            <input type="password" placeholder="Tasty@123" className="input" />
          </label>

          <button className="btn primary">Register partner</button>
        </form>

        <div className="auth-foot">Already registered? <a href="/foodpartner/login">Sign in</a></div>
      </div>
    </div>
  )
}

export default FoodPartnerRegister
