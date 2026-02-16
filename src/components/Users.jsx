import React, { useEffect, useState } from 'react'
import axios from "axios"

const Users = () => {
    const [users, setUser] = useState([])
    
    useEffect(()=>{
        axios.get("/api/users")
        .then((response)=>{
            setUser(response.data)
        })
        .catch((error)=>{
            console.log(error)
        })
    },[])

  return (
    <div>
        <h2>Users Data </h2> 
     {
        users.map((user) => (
  <div key={user.id}>
    <h2>{user.name}</h2>
    <h3>{user.message}</h3>
  </div>
))

     }
      </div>


  )
}

export default Users