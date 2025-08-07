import React, { useEffect, useState } from 'react'
import axios from 'axios'
import route from '../route'

function Profile() {
    const value = localStorage.getItem("Auth")
    const [profile,setProfile] = useState({})
    useEffect(()=>{

        getdata()
    },[])
    const getdata =async ()=>{
        try {
        const {status,data}= await axios.get(`${route()}profile`,{headers:{"Authorization":`Bearer ${value}`}})
        if(status == 200){
      console.log("fetched data",data);
      setProfile(data.user)
        }else{
            alert(data.msg)
        }
      
            
        } catch (error) {
            
        }
    }
  return (
    <>
     <div>{profile.username}</div>
    <img src={profile.profile} alt="" height={100} width={100}/>
    <div>{profile.email}</div>

    </>
   


  )
}

export default Profile