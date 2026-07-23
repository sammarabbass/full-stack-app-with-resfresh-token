import React, { useEffect, useState } from 'react'
import { getProfile } from '../api/user'
import Navbar from '../components/Navbar'
import { getRole } from '../utils/getRole'
// import { authHeader } from '../api/axios'

const Dashboard = () => {
    // const [user, setUser] = useState(null)
    const role = getRole();
    useEffect(()=>{
      getProfile()
      .then(res=>console.log(res.data)
      .catch(()=> alert("Unauthorized"))
      )
    },[])
  return (
    <div>
      {/* <Navbar/> */}
      <h2>User Dashboard</h2>
      {role === "admin" && <a href='/admin'>Go to Admin</a>}
      <a href="/change-password">Change Password</a>
    </div>
  )
}

export default Dashboard
