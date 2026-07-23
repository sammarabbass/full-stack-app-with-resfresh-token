
import React, { useEffect } from 'react'
import { getAdmin } from '../api/auth'
// import { authHeader } from '../api/axios'

const Admin = () => {
    useEffect(()=>{
        getAdmin()
        .then(res=>console.log(res.data)
        .catch(()=> alert("Not Authorized"))
        
        )
    },[])
  return (
    <div>
      <h2>Admin Panel</h2>
    </div>
  )
}

export default Admin
