import React from 'react'
import img3 from '../assets/img3.jpg'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const SinglePost = () => {
  return (
    <>
    <div className="page-wrapper">
    {/*content*/}
    <div className="content clearfix">
      <div className="main-content single">
        <h1 className="post-title">This is the title of the Post &nbsp; <FaEdit /><MdDelete /></h1>
        <div className="post-content">
          <p>
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates
            rerum iusto soluta omnis! Odio, placeat.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            perspiciatis ratione rerum recusandae saepe, maxime blanditiis.
            Voluptate, odio architecto in beatae unde culpa? Aspernatur officia
            aliquam dolorem, eveniet omnis laboriosam.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas
            tempora voluptates error veniam exercitationem impedit voluptas,
            quisquam rem dolor praesentium, libero incidunt distinctio deleniti
            voluptate iure sit aspernatur! Quo eum iste exercitationem fuga
            nulla quidem earum possimus veniam id sequi?
          </p>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus,
            distinctio!
          </p>
          <p>
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates
            rerum iusto soluta omnis! Odio, placeat.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            perspiciatis ratione rerum recusandae saepe, maxime blanditiis.
            Voluptate, odio architecto in beatae unde culpa? Aspernatur officia
            aliquam dolorem, eveniet omnis laboriosam.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas
            tempora voluptates error veniam exercitationem impedit voluptas,
            quisquam rem dolor praesentium, libero incidunt distinctio deleniti
            voluptate iure sit aspernatur! Quo eum iste exercitationem fuga
            nulla quidem earum possimus veniam id sequi?
          </p>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus,
            distinctio!
          </p>
          
        </div>
      </div>
<div className="sidebar single">
        <div className="section popular">
          <h2 className="section-title">Popular</h2>
          <div className="post clearfix">
           <img src={img3} alt=""/>
            <a href="" className="title">
              <h4>How to overcome your fears</h4>
            </a>
          </div>
          <div className="post clearfix">
            <img src={img3} alt=""/>
            <a href="" className="title">
              <h4>How to overcome your fears</h4>
            </a>
          </div>
          <div className="post clearfix">
            <img src={img3} alt=""/>
            <a href="" className="title">
              <h4>How to overcome your fears</h4>
            </a>
          </div>
          <div className="post clearfix">
            <img src={img3} alt=""/>
            <a href="" className="title">
              <h4>How to overcome your fears</h4>
            </a>
          </div>
          <div className="post clearfix">
            <img src={img3} alt=""/>
            <a href="" className="title">
              <h4>How to overcome your fears</h4>
            </a>
          </div>
        </div>
        </div>
      </div>
      
      </div>
    </>
  )
}

export default SinglePost
