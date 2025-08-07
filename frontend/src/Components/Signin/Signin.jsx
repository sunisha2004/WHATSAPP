import React, { useState } from 'react';
import axios from 'axios';
import route from '../route';
import './Sign.scss'
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';



function Signin() {
  const [loginDetails, setDetails] = useState({
    email: '',
    password: ''
  });

  const navivgate = useNavigate()
  const handleChange = (e) => {
    setDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { status, data } = await axios.post(
        `${route()}sigin`,
        loginDetails,
        { headers: { 'Content-Type': 'application/json' } }

        
      );
// window.location.reload()
      if (status === 200) {
        localStorage.setItem('Auth', data.token);
        alert(data.msg);
        navivgate('/')
        window.location.reload()

      
      } else {
        alert(data.msg);
      }
    } catch (error) {
      console.log('Login failed:', error);
    }
  };

  return (
    <div className="signin-container">
      <form className="signin-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Sign In</button>
       <p className="signup-link">
  Don’t have an account? <Link to="/signup">Sign Up</Link>
</p>

      </form>
    </div>
  );
}

export default Signin;
