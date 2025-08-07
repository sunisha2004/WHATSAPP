import React, { useEffect, useState} from 'react';
import axios from 'axios'
import route from '../route'
import './Nav.scss';
import {useNavigate} from 'react-router-dom'
import { use } from 'react';

function Nav() {
  const navigate = useNavigate()
  const value = localStorage.getItem("Auth")
  
  const [showDropdown, setShowDropdown] = useState(false);
  const [user,setUser] = useState({})
 
useEffect(()=>{
  getDetails()

},[])
// useEffect(()=>{
// if(!value){
//     // window.location.reload()
//     navigate('/signin')
//   }
// },[value])
const getDetails= async()=>{
  try {
    const {status,data}= await axios.get(`${route()}nav`,{headers:{"Authorization":`Bearer ${value}`}})
    if(status == 200){
      console.log("fetched data",data);
      
      setUser(data.user)
      
    }
    else{
      alert(data.msg)
      navigate('/signin')
    }
  } catch (error) {
    // console.log(error);

    navigate('/signin')
    
  }
}
  const toggleDropdown = () => setShowDropdown((prev) => !prev);

 

  return (
    <nav className="nav-container">
      <div className="nav-left">let's talk!</div>

      <div className="nav-right" onClick={toggleDropdown}>
        <img
          src={user.profile}
          alt="Profile"
          className="profile-img"
        />
        <span className="username">{user.username}</span>
        <span className="dropdown-arrow">▾</span>

        {showDropdown && (
          <div className="dropdown-menu">
            <a href="/profile">Profile</a>
            <button>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Nav;
