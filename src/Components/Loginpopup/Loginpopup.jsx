import React, { useState } from 'react'
import'./Loginpop.css'
import { assets } from '../../../../../pages_image/assets/frontend_assets/assets'
const Loginpopup = ({setShowLogin}) => {
  const[currState,setcurrState] = useState("Login")
  return (
    <div className='login-popup'>
      <form className='login-popup-container'>
      <div className='login-popup-title'>
        <h2>{currState}</h2>
        <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt=""/>
      </div>
      
      <div className='login-popup-inputs'>
      {currState==="Login"?<></>:<input type='text' placeholder='Your name' required/>}
        <input type='email' placeholder='Email address' required/>
        <input type='password' placeholder='Password' required/>
      </div>
      <button>{currState==="Sign up"?"create account":"Log in"}</button>
      <div className='login-popup-condition'>
        <input type='checkbox' required/>
        <p>By continuing,i agree to the Terms of Service and Privacy Policy</p>
      </div>
      {currState==="Login"?<p onClick={()=>setcurrState("Sign up")} className='login-popup-change-state'>Create a new account? <span>click here</span></p>:<p onClick={()=>setcurrState("Login")} className='login-popup-change-state'>Already have an account?<span> login here </span></p>}
      
       </form>
    </div>
  )
}

export default Loginpopup