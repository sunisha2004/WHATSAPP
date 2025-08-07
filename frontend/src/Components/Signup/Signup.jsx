import React, { useState } from 'react';
import axios from 'axios';
import route from '../route';
import './Signup.scss';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
  const [user, setUser] = useState({
    email: '',
    password: '',
    cpassword: '',
    username: '',
    phone: '',
    profile: ''
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = async (e) => {
    const profile = await convertToBase64(e.target.files[0]);
    setUser((prev) => ({ ...prev, profile }));
  };

  function convertToBase64(file) {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => resolve(fileReader.result);
      fileReader.onerror = (error) => reject(error);
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data, status } = await axios.post(`${route()}signup`, user);
      alert(data.msg);
      navigate('/signin')

      
    } catch (error) {
      console.log('Error occurred:', error);
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <label className="custom-file-upload">
          <input type="file" accept="image/*" onChange={handleFile} />
          Upload Profile
        </label>

        <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <input type="password" name="cpassword" placeholder="Confirm Password" onChange={handleChange} required />
        <input type="text" name="phone" placeholder="Phone" onChange={handleChange} required />

        <button type="submit">Sign Up</button>
       <p className="login-link">
  Already have an account? <Link to="/signin">Login</Link>
</p>
      </form>
    </div>
  );
}

export default Signup;
