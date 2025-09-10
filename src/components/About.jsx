 import React, { useEffect , useState} from 'react';
 import '../assets/style/style.css';
 import icon from '../assets/images/logo.png';
 import { Link } from 'react-router-dom';
 import AOS from 'aos';
 import 'aos/dist/aos.css';
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.bundle.min.js';
 import aimage from '../assets/images/a.jpg';
 import aboutHero from '../assets/images/h.jpg';
 function About() {
   useEffect(() => {
     AOS.init({
       duration: 1000, // animation duration
       once: true,     // animation only once
     });
   }, []);
   return (
         <>
           {/* Navbar */}
           <nav className="navbar navbar-expand-lg    px-4" style={{ backgroundColor: 'orange' }} data-aos="fade-right">
             <div className="container-fluid">
               <Link className="navbar-brand text-white" to="/"> MACHOTECH</Link>
               <Link to="/">
                                       <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                       </Link>
               <button className="navbar-toggler justify-content-end  bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                 <span className="navbar-toggler-icon"></span>
               </button>
     
               <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                 <ul className="navbar-nav">
                   <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                   <li className="nav-item mx-2"><Link to="/Service" className="nav-link text-white">OUR SERVICES</Link></li>
    <li className="nav-item mx-2"><Link to="/profile" className="nav-link text-white">PROFILE</Link></li>
                    <li className="nav-item mx-2"><Link to="/machine" className="nav-link text-white">MACHINING</Link></li>
                                     <li className="nav-item mx-2"><Link to="/metal" className="nav-link text-white">METAL FABRICATION</Link></li>
   
                    <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                   <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                    <li className="nav-item mx-2"><Link to="/Signin" className="nav-link text-white">SIGNIN</Link></li>
   
                   
   
   
   
                 </ul>
                   
               </div>
             
             </div>
              
         </nav>
      {/* Hero Section */}
      <section
        className="d-flex mt-5 align-items-center text-white text-center" data-aos="slide-right"
        style={{
          backgroundImage: `url(${aboutHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="container">
          <h1 className="fw-bold  text-light display-4">About Us</h1>
          <p className="lead text-light ">Precision. Innovation. Reliability.</p>
        </div>
      </section>

      
           
         

           <div className="container mt-5 mb-5" data-aos="slide-left">
        <div className="row align-items-center">
          {/* Left side - Image */}
          <div className="col-md-6 mb-4 mb-md-0">
            <img 
              src={aimage} 
              alt="Workshop" 
              className="img-fluid rounded shadow"
            />
          </div>

          {/* Right side - Content */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">About Us</h2>
            <p className="text-dark">
              At <strong>MACHOTECH</strong>, we specialize in delivering 
              high-quality machinery solutions that keep industries moving forward. 
              With years of experience in precision engineering, fabrication, and 
              machine maintenance, our workshop has built a strong reputation for 
              reliability, innovation, and customer trust.
            </p>

            <h5 className="mt-4">🎯 Our Mission</h5>
            <p className="text-dark">
              To provide world-class mechanical solutions that enhance productivity, 
              ensure durability, and drive growth for industries across the region.
            </p>

            <h5 className="mt-4">👷 Our Vision</h5>
            <p className="text-dark">
              To become the leading machinery workshop, known for innovation, 
              precision, and a commitment to excellence in every project.
            </p>

            <h5 className="mt-4">💡 Why Choose Us?</h5>
            <ul className="text-dark list-unstyled">
              <li> Skilled and experienced engineers</li>
              <li> Latest tools and machinery</li>
              <li> On-time project delivery</li>
              <li> Tailored solutions for industries</li>
              <li> Strong focus on quality and safety</li>
            </ul>
          </div>
        </div>
        
      </div>
       <div className="col-lg-6">
              <h2 className="fw-bold mb-3">Our Story</h2>
              <p className="text-dark">
                Founded with a vision to deliver unmatched mechanical solutions,
                <strong> MACHOTECH </strong> has been serving industries 
                with precision and dedication. Our team of expert engineers and 
                technicians ensures that every project meets the highest standards 
                of quality and efficiency.
              </p>
              <p className="text-dark">
                From CNC machining and fabrication to maintenance and custom 
                machine design, we pride ourselves on being a trusted partner 
                for industries looking to achieve excellence.
              </p>
            </div>
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                          <div className="footer-links">
<h3>MACHOTECH</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/Service">Our Services</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
               <li><Link to="/profile">Profile</Link></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Terms</a></li>
                <li><a href="#">Help and Support</a></li>
                <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">Machines</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Career</a></li>

                                <li><a href="#">Terms And Conditions</a></li>

              </ul>
            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>MACHOTECH &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  