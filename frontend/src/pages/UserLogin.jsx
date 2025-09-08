import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import Video from '../components/Video';
// using remote ImageKit-hosted video URL instead of local import

const UserLogin = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target[0].value;
    const password = e.target[1].value;

    if(!email || !password){
      alert("Please fill all the fields");
      return;
    }
    console.log(email,password);
  const response = await axios.post("https://zomato-stackup-backend.onrender.com/api/auth/user/login",{
      email,
      password
    },{
      withCredentials : true
    })
    console.log(response.data);
    navigate('/');

  }
  return (
    <div className="auth-container">
      {/* background video */}
      {/* <Video/> */}
      <button
        className="auth-switch"
        onClick={() => navigate('/foodpartner/login')}
        aria-label="Go to food partner login"
      >
        Click Here If you're a Food Partner ?
      </button>
      <div className="auth-card">
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-sub">Sign in to access your account</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="label">Email</span>
            <input type="email" placeholder="you@example.com" className="input" />
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input type="password" placeholder="Your password" className="input" />
          </label>

          <button className="btn primary">Sign in</button>
        </form>

        <div className="auth-foot">New here? <a href="/user/register">Create an account</a></div>
      </div>
    </div>
  )
}

export default UserLogin
