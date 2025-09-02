import React from 'react'
import img2 from '../assets/img2.jpg'
import { Link } from 'react-router-dom'
import Single from '../Pages/Single'
import SinglePost from '../Pages/SinglePost'


const Content = () => {
  return (
    <>
      <div className="content clearfix">
  <div className="main-content">
    <h1 className="recent-post-title">Recent Posts</h1>
    <div className="post">
      <img src={img2} alt="" className="post-image" />
      <div className="post-preview">
        <h2>
          
            The strongest and sweetest songs yet remain to be sung
          
        </h2>
        <i className="far fa-user" />&nbsp;
        Awa Melvine &nbsp;
        <i className="far fa-calendar" />&nbsp;
        Mar 11,2023
        <p className="preview-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam expedita
          tenetur, rem quasi provident nobis autem.
        </p>
       <Link to="/single" element={<Single/>} className="btn read-more">
          Read More
        </Link>
      </div>
    </div>
    <div className="post">
      <img src={img2} alt="" className="post-image" />
      <div className="post-preview">
        <h2>
         
            The strongest and sweetest songs yet remain to be sung
          
        </h2>
        <i className="far fa-user" />&nbsp;
        Awa Melvine &nbsp;
        <i className="far fa-calendar" />&nbsp;
        Mar 11,2023
        <p className="preview-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam expedita
          tenetur, rem quasi provident nobis autem.
        </p>
        <Link to="/single" element={<Single/>} className="btn read-more">
          Read More
        </Link>
      </div>
    </div>
    <div className="post">
      <img src={img2} alt="" className="post-image" />
      <div className="post-preview">
        <h2>
         
            The strongest and sweetest songs yet remain to be sung
          
        </h2>
        <i className="far fa-user" />&nbsp;
        Awa Melvine &nbsp;
        <i className="far fa-calendar" />&nbsp;
        Mar 11,2023
        <p className="preview-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam expedita
          tenetur, rem quasi provident nobis autem.
        </p>
        <Link to="/single" element={<Single/>} className="btn read-more">
          Read More
        </Link>
      </div>
    </div>
  </div>


<div className="sidebar">
  <div className="section search">
    <h2 className="section-title">Search</h2>
    <form action="index.html" method="post">
      <input
        type="text"
        name="Search-term"
        className="text-input"
        placeholder="search..."
      />
    </form>
  </div>
  <div className="section topics">
    <h2 className="section-title">Topics</h2>
    <ul>
      <li>
        <Link to="/post" element={<SinglePost/>}>Poems</Link>
      </li>
      <li>
        <Link to="/post" element={<SinglePost/>}>Quotes</Link>
      </li>
      <li>
        <Link to="/post" element={<SinglePost/>}>Fiction</Link>
      </li>
      <li>
        <Link to="/post" element={<SinglePost/>}>Biography</Link>
      </li>
      <li>
        <Link to="/post" element={<SinglePost/>}>Motivation</Link>
      </li>
      <li>
        <Link to="/post" element={<SinglePost/>}>Inspiration</Link>
      </li>
      <li>
       <Link to="/post" element={<SinglePost/>}>Life Lessons</Link>
      </li>
    </ul>
  </div>
</div>
</div>

    </>
  )
}

export default Content
