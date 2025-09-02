import React from 'react'
import Login from './Login'

const Register = () => {
  return (
   <>
  <header>
    <div className="logo">
      <h1 className="logo-text">
        <span>Awa</span>Inspires
      </h1>
    </div>
    <i className="fa fa-bars menu-toggle" />
    <ul className="nav">
      <li>
        <a href="">Home</a>
      </li>
      <li>
        <a href="">About</a>
      </li>
      <li>
        <a href="">Services</a>
      </li>
      <li>
        <a href="">
          <i className="fa fa-users" />
          Awa Melvin
          <i className="fa fa-chevron-down" style={{ fontSize: ".8em" }} />
        </a>
        <ul>
          <li>
            <a href="">Dashboard</a>
          </li>
          <li>
            <a href="" className="logout">
              Log out
            </a>
          </li>
        </ul>
      </li>
    </ul>
  </header>
  <div className="auth-content">
    <form>
      <h2 className="form-title">Register</h2>
      {/*<div class="msg error">
  <li>Username required</li>
</div>*/}
      <div>
        <label>Username</label>
        <input type="text" name="username" className="text-input" />
      </div>
      <div>
        <label>Email</label>
        <input type="email" name="email" className="text-input" />
      </div>
      <div>
        <label>Password</label>
        <input type="password" name="password" className="text-input" />
      </div>
      <div>
        <label>Password Confirmation</label>
        <input type="password" name="passwordConf" className="text-input" />
      </div>
      <div>
        <button type="submit" name="register-btn" className="btn btn-big">
          Register
        </button>
      </div>
      <p>
        Or <a href={<Login/>}>Sign In</a>
      </p>
    </form>
  </div>
</>

  )
}

export default Register
