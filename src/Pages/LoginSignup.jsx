import React from 'react'
import'./CSS/LoginSignup.css'

export const LoginSignup = () => {
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input type="text" placeholder='your name' />
          <input type="email" placeholder='email address' />
          <input type="password" placeholder='passward' />

        </div>
        <button>Continue</button>
        <p className='loginsignup-login'>already have an account ? <span>login here</span></p>
        <div className="loginsignup-agree">
          <input type="checkbox" name='' id=''/>
          <p>by continue  i agree to the terms of use & privacy policy</p>
        </div>
      </div>
    </div>
  )
}
