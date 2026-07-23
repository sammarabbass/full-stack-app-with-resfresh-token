import React from 'react'
import { logout } from '../utils/Logout'

const Navbar = () => {
  return (
    <nav>
        <button onClick={logout}>logout</button>
    </nav>
  )
}

export default Navbar
