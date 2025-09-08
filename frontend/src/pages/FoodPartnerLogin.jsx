import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import Video from '../components/Video'

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const handleOnSubmit = (e) => {
    e.preventDefault();
    const email = e.target[0].value;
    const password = e.target[1].value;
    
    if(!email || !password){
      alert("Please fill all the fields");
      return;
    }
    console.log(email,password);
  axios.post("https://zomato-stackup-backend.onrender.com/api/auth/foodpartner/login",{
      email,
      password
    },{
      withCredentials : true
    })
    .then((response) => {
      console.log(response.data);
      navigate('/food/addfood');
    })
    .catch((error) => {
      console.error("There was an error!", error);
      alert("Login failed. Please check your credentials and try again.");
    });
  }
  return (
    <div className="auth-container">
      <Video/>
      <button
        className="auth-switch"
        onClick={() => navigate('/user/login')}
        aria-label="Go to user login"
      >
        Click Here If you're a User ?
      </button>
      <div className="auth-card">
        <h1 className="auth-title">Partner sign in</h1>
        <p className="auth-sub">Access your partner dashboard</p>

        <form className="auth-form" onSubmit={handleOnSubmit}>
          <label className="field">
            <span className="label">Email</span>
            <input type="email" placeholder="business@example.com" className="input" />
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input type="password" placeholder="Your password" className="input" />
          </label>

          <button className="btn primary">Sign in</button>
        </form>

        <div className="auth-foot">Need an account? <a href="/foodpartner/register">Create one</a></div>
      </div>
    </div>
  )
}

export default FoodPartnerLogin
