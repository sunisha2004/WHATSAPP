import React, { useEffect, useState } from 'react'
import axios from 'axios'
import route from '../route'
function Listpeople() {
    const value = localStorage.getItem("Auth")

    const [people,setPeople] = useState([])

    useEffect(()=>{
        getDetails()
    },[])

    const getDetails = async()=>{
        const {status,data} = await axios.get(`${route()}listpeople`,{headers:{"Authorization":`Bearer ${value}`}})
        if(status == 200){
            console.log("data::",data);
            
            setPeople(data.people)
        }else{
            alert(data.msg)
        }
    }
  return (
    <div>
        {people.map((user,index)=>(
        <div key={index}>
            <div>{user.username}</div>
        </div>
        ))}
    </div>
  )
}

export default Listpeople