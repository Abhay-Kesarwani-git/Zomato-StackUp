import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import Video from '../components/Video'

const UserRegister = () => {
  const navigate = useNavigate();

  const handdleOnSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;

    if(!fullName || !email || !password){
      alert("Please fill all the fields");
      return;
    }
    console.log(fullName,email,password);
  const response = await axios.post("https://zomato-stackup-backend.onrender.com/api/auth/user/register",{
      fullName,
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
          <Video/>
      <div className="auth-card">
        <h1 className="auth-title">Create account</h1>
        <p className="auth-sub">for users — simple, fast and secure</p>

        <form className="auth-form" onSubmit={handdleOnSubmit}>
          <label className="field">
            <span className="label">Full name</span>
            <input type="text" placeholder="Jane Doe" className="input" />
          </label>

          <label className="field">
            <span className="label">Email</span>
            <input type="email" placeholder="you@example.com" className="input" />
          </label>

          <label className="field">
            <span className="label">Password</span>
            <input type="password" placeholder="Enter a strong password" className="input" />
          </label>

          <button className="btn primary">Create account</button>
        </form>

        <div className="auth-foot">Already have an account? <a href="/user/login">Sign in</a></div>
      </div>
    </div>
  )
}

export default UserRegister
