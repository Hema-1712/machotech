

import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Signin() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    userType: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Add form submission logic (API call) here
    alert('Account created successfully!');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      userType: '',
      password: ''
    });
  };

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
  <div className="container text-light mt-5 mb-5 " data-aos="slide-right">
        <div className="signup-form bg-dark p-4 shadow rounded mx-auto" style={{ maxWidth: '500px' ,borderRadius:'12px' }}data-aos="slide-right">
          <h2 className="text-center text-light mb-4">Sign Up Machotech</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label" data-aos="flip-right">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="fullName"
                placeholder='enter your first name'
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
  
            <div className="mb-3">
              <label className="form-label"data-aos="flip-right">Email Address</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder='machotech@gmail.com'
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
  
            <div className="mb-3"data-aos="flip-right">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                name="phone"
                placeholder='enter your mobile number'
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
  
            
  
            <div className="mb-3"data-aos="flip-right">
              <label className="form-label">Create Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder='***********'
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
             <div className="mb-3"data-aos="flip-right">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder='***********'
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
  
            <button type="submit" className="btn btn-danger w-100"data-aos="flip-right">Create Account</button>
          </form>
          <p className="text-center text-light mt-3"data-aos="flip-right">
            Already have an account? <Link to="/login" className='text-light' >
            LOG IN</Link>
          </p>
        </div>
      </div>
   
  
     
   
    
    
     
  
    {/* Footer */}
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
  
  export default Signin;
  