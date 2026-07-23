import React, { useState } from 'react'
import { signupUser } from '../api/auth';

const Signup = () => {
    const [form, setForm] = useState({
        email: "",
        password : ""
    });

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try{
            await signupUser(form)
            alert("SignUp successfully")
        }catch(err){
            alert(err.response?.data?.message)

        }
    }
  return (
    <div>
      <h2>SIgnup</h2>
      <form onSubmit={handleSubmit}>
        <input type="email"
            placeholder='email'
            onChange={(e)=>setForm({...form, email:e.target.value})
            } 
        />
        <input type="password"
            placeholder='password'
            onChange={(e)=>setForm({...form, password:e.target.value})
            } 
        />
        <button type='submit'>Signup</button>
      </form>
    </div>
  )
}

export default Signup
