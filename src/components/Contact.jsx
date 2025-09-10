 import React, { useEffect , useState} from 'react';
 import '../assets/style/style.css';
 import icon from '../assets/images/logo.png';
 import { Link } from 'react-router-dom';
 import AOS from 'aos';
 import 'aos/dist/aos.css';
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.bundle.min.js';
 function Contact() {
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
     
    <section className="py-5 bg-light" id="contact" data-aos="slide-right">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Get in Touch</h2>
          <p className="text-dark">
            Have a question or need a quote? Reach out to us today.
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="p-4 bg-white rounded shadow-sm h-100">
              <h5 className="fw-bold mb-3">📍 Our Location</h5>
              <p className="text-muted">123 Industrial Area, Your City, Country</p>

              <h5 className="fw-bold mb-3">📞 Call Us</h5>
              <p className="text-muted">+91 98875 43210</p>

              <h5 className="fw-bold mb-3">📧 Email</h5>
              <p className="text-muted">info@machotech.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="p-4 bg-white rounded shadow-sm h-100">
              <h5 className="fw-bold mb-3">Send Us a Message</h5>
              <form>
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary px-4">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="rounded shadow-sm overflow-hidden" style={{ height: "400px" }}>
              <iframe
                title="Workshop Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.246983646464!2d-122.41941538468174!3d37.7749297797599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808f74e7e4d7%3A0x9f57c6a5d6dbe57b!2sIndustrial%20Area!5e0!3m2!1sen!2sin!4v1693912345678!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>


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
  
  export default Contact;
  