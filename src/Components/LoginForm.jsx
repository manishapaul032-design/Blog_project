import React from 'react'
import { Link } from 'react-router-dom'
import Register from '../Pages/Register'
import Navbar from '../Components/Navbar'


const LoginForm = () => {
  return (
   <>
     <Navbar/>
<div className="auth-content">
  <form>
    <h2 className="form-title">Login</h2>
    <div>
      <label>Username</label>
      <input type="text" name="username" className="text-input" />
    </div>
    <div>
      <label>Password</label>
      <input type="password" name="password" className="text-input" />
    </div>
    <div>
      <button type="submit" name="login-btn" className="btn btn-big">
        Login
      </button>
    </div>
    <p>
      Or <Link to='/register' element={<Register/>}>Sign Up</Link>
    </p>
  </form>
</div>



    </>
  )
}

export default LoginForm
