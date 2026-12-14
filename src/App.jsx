import React from "react";
import "./App.css";
import image1 from "../public/image1.jpg";
import image2 from "../public/image2.jpg";
import image3 from "../public/image3.jpg";
import image4 from "../public/image4.jpg";
function App() {

  return(
    <div className="page">
 <div className="Nav-links">
  <h2>Home Unik</h2>
  <nav>
    <a>Home</a>
     <a>Services</a>
      <a>About</a>
       <a>Testimonial</a>
        <a>Blog</a>
        <div className="nav-btn">Book Now</div>
  </nav>
</div>
<div className="upper-body">
  <p className="fade">WELCOME TO HOME UNIK</p>
<h1>Invest Today in <br/>Your Dream Home</h1>
</div>
<div className="lower-body">
  <h6>PROPERTY TYPES</h6>
  <h2>Explore Apartment Types</h2>
  <div className="box-row">
    <div className="box">
      <h5>Houses</h5>
      <p>22 Properties</p>
    </div>
     <div className="box">
      <h5>Apartments</h5>
      <p>32 Properties</p>
     </div>
      <div className="box">
        <h5>Office</h5>
        <p>42 Properties</p>
      </div>
       <div className="box">
        <h5>Townhome</h5>
        <p>18 Properties</p>
       </div>
        <div className="box">
          <h5>Bungalow</h5>
          <p>40 Properties</p>
        </div>
  </div>
</div>
<div className="footer">
  <span>
  <h6>PROPERTIES</h6>
  <h1>Featured Properties</h1>
  </span>
  <div className="img-row">
  <figure>
<img src="image2.jpg" alt="image2" />
<h4>Luxury Family Home</h4>
<p className="sub">New York City, CA,USA</p>
   
    <div className="flex">
      <span>
         
        <p>6 Bedroom</p>
        <p>720 SQ meter</p>
      </span>
      <span>
        <p>6 Boardroom</p>
        <p>1 Garage</p>
      </span>
    </div>
    <div className="base">
      <p>$150,000</p>
      <button  className="btn">View processing</button>
    </div>
  </figure>
  <figure>
    <img src="image3.jpg" alt="image3" />
    <h4>Equestrian Family Home</h4>
<p className="sub">New York City, CA,USA</p>
   
    <div className="flex">
      <span>
         
        <p>6 Bedroom</p>
        <p>720 SQ meter</p>
      </span>
      <span>
        <p>6 Boardroom</p>
        <p>1 Garage</p>
      </span>
    </div>
     <div className="base">
      <p>$150,000</p>
      <button  className="btn">View processing</button>
    </div>
  </figure>
  <figure>
    <img src="image4.jpg" alt="image4" />
    <h4>Mountain View Condos</h4>
<p className="sub">New York City, CA,USA</p>
   
    <div className="flex">
      <span>
         
        <p>6 Bedroom</p>
        <p>720 SQ meter</p>
      </span>
      <span>
        <p>6 Boardroom</p>
        <p>1 Garage</p>
      </span>
    </div>
     <div className="base">
      <p>$150,000</p>
      <button  className="btn">View processing</button>
    </div>
  </figure>
  </div>
</div>
 </div>
  );
}
export default App;