import  React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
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
      <Link to="/">Home</Link>
    </li>
    <li>
      <Link to="/about">About</Link>
    </li>
    <li>
      <Link to="/service">Services</Link>
    </li>
    <li>
      <Link to="/write">Write</Link>
    </li>
    <li>
      <Link to="/login">Login</Link>
    </li>
    
    
    <li>
      <Link to="">
        <i className="fa fa-users" />
        Awa Melvin
        <i className="fa fa-chevron-down" style={{ fontSize: ".8em" }} />
      </Link>
      <ul>
        <li>
          <Link to="">Dashboard</Link>
        </li>
        <li>
          <Link to="" className="logout">
            Log out
          </Link>
        </li>
      </ul>
    </li>
  </ul>
</header>

    </>
  )
}

export default Navbar
