import React from "react";
import img3 from '../assets/img3.jpg'
import Navbar from '../Components/Navbar'




const Single = () =>{
  const data= {
    name:'This is Array',
    body:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates rerum iusto soluta omnis! Odio, placeat.Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates rerum iusto soluta omnis! Odio, placeatLorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates rerum iusto soluta omnis! Odio, placeat'
  }
  return(
        <>
        <Navbar />
        <div className="image">
          <img src={img3} alt=""/>
        </div>
     
  <div className="page-wrapper">
    {/*content*/}
    <div className="content clearfix">
      <div className="main-content single">
        <h1 className="post-title">{data.name}</h1>
        <div className="post-content">
          <p>
            {data.body}
          </p>
          
        </div>
      </div>
      {/*sidebar*/}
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
        <div className="section topics">
          <h2 className="section-title">Topics</h2>
          <ul>
            <li>
              <a href="">Poems</a>
            </li>
            <li>
              <a href="">Quotes</a>
            </li>
            <li>
              <a href="">Fiction</a>
            </li>
            <li>
              <a href="">Biography</a>
            </li>
            <li>
              <a href="">Motivation</a>
            </li>
            <li>
              <a href="">Inspiration</a>
            </li>
            <li>
              <a href="">Life Lessons</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  {/*footer*/}
  <div className="footer">
    <div className="footer-content">
      <div className="footer-section about">
        <h1 className="logo-text">
          <span>Awa</span>Inpires
        </h1>
        <p>
          AwaInpires is fictional blog conceived for the purpose of a tutorial
          on YouTube. However, Awa has a blog called pieceofadvice.org where he
          writes truely inspiring stuff.
        </p>
        <div className="contact">
          <span>
            <i className="fas fa-phone" />
            &nbsp; 123-456-789
          </span>
          <span>
            <i className="fas fa-envelope" />
            &nbsp; info@awainspires.com
          </span>
        </div>
        <div className="socials">
          <a href="">
            <i className="fab fa-facebook" />
          </a>
          <a href="">
            <i className="fab fa-instagram" />
          </a>
          <a href="">
            <i className="fab fa-twitter" />
          </a>
          <a href="">
            <i className="fab fa-youtube" />
          </a>
        </div>
      </div>
      <div className="footer-section links">
        <h2>Quick Links</h2>
        <br />
        <ul>
          <a href="">
            <li>Events</li>
          </a>
          <a href="">
            <li>Team</li>
          </a>
          <a href="">
            <li>Mentores</li>
          </a>
          <a href="">
            <li>Gallery</li>
          </a>
          <a href="">
            <li>Terms and Conditions</li>
          </a>
        </ul>
      </div>
      <div className="footer-section contact-form">
        <h2>Contact use</h2>
        <br />
        <form action="index.html" method="post">
          <input
            type="email"
            name="email"
            className="text-input contact-input"
            placeholder="Your email address...."
          />
          <textarea
            rows={4}
            className="text-input contact-input"
            placeholder="Your message...."
            defaultValue={""}
          />
          <button type="submit" className="btn btn-big contact-btn">
            <i className="fas fa-envelope" />
            Send
          </button>
        </form>
      </div>
    </div>
    <div className="footer-bottom">
      © codingpoets.com | Designed by Awa Melvine
    </div>
  </div>
</>

       
    )
}
export default Single