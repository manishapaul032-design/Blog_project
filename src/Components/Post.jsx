import React from 'react'
import img1 from '../assets/img1.jpg';

const Post = () => {
  return (
    <>
      <div className="page-wrapper">
  <div className="post-slider">
    <h1 className="slider-title">Trending Posts</h1>
    <i className="fas fa-chevron-left prev" />
    <i className="fas fa-chevron-right next" />
    <div className="post-wrapper">
      <div className="post">
        <img src={img1} alt="" className="slider-image" />
        <div className="post-info">
          <h4>
            <a href="single.html">One day your life will flash before eyes</a>
          </h4>
          <i className="far fa-user" />&nbsp;
          Awa Melvine &nbsp;
          <i className="far fa-calendar" />&nbsp;
          Mar 8,2023
        </div>
      </div>
      <div className="post">
         <img src={img1} alt="" className="slider-image" />
        <div className="post-info">
          <h4>
            <a href="single.html">One day your life will flash before eyes</a>
          </h4>
          <i className="far fa-user" />&nbsp;
          Awa Melvine &nbsp;
          <i className="far fa-calendar" />&nbsp;
          Mar 8,2023
        </div>
      </div>
      <div className="post">
         <img src={img1} alt="" className="slider-image" />
        <div className="post-info">
          <h4>
            <a href="single.html">One day your life will flash before eyes</a>
          </h4>
          <i className="far fa-user" />&nbsp;
          Awa Melvine &nbsp;
          <i className="far fa-calendar" />&nbsp;
          Mar 8,2023
        </div>
      </div>
      
      
    </div>
  </div>
</div>

    </>
  )
}

export default Post
