 import React, { useEffect , useState} from 'react';
 import '../assets/style/style.css';
 import icon from '../assets/images/logo.png';
 import { Link } from 'react-router-dom';
 import AOS from 'aos';
import { FaCog, FaWrench, FaHammer, FaTools,FaIndustry,FaSync,FaBolt,FaCompressArrowsAlt,FaShieldAlt } from "react-icons/fa";
 import 'aos/dist/aos.css';
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.bundle.min.js';
 function Service() {
   useEffect(() => {
     AOS.init({
       duration: 1000, // animation duration
       once: true,     // animation only once
     });
   }, []);
   const services = [
    {
      icon: <FaCog size={40} className="text-primary" />,
      title: "CNC Machining",
      desc: "High-precision CNC machining for components across multiple industries.",
    },
    {
      icon: <FaHammer size={40} className="text-primary" />,
      title: "Welding & Fabrication",
      desc: "Durable and custom welding, fabrication, and structural works.",
    },
    {
      icon: <FaWrench size={40} className="text-primary" />,
      title: "Machine Maintenance",
      desc: "Repair, servicing, and preventive maintenance for all types of machinery.",
    },
    {
      icon: <FaTools size={40} className="text-primary" />,
      title: "Custom Machine Design",
      desc: "Tailor-made machinery solutions to meet your specific requirements.",
    },
     {
      icon: <FaIndustry size={36} className="text-primary" />,
      title: "Machine Installation",
      desc: "Expert installation and commissioning of machines with safety assurance.",
    },
    {
      icon: <FaSync size={36} className="text-primary" />,
      title: "Retrofit & Upgrades",
      desc: "Upgrade old machinery with modern technology and automation systems.",
    },
    {
      icon: <FaCog size={36} className="text-primary" />,
      title: "Spare Parts Supply",
      desc: "Supply of genuine spare parts and components for various machinery.",
    },
    {
      icon: <FaCompressArrowsAlt size={36} className="text-primary" />,
      title: "Hydraulic & Pneumatic Systems",
      desc: "Design, repair, and maintenance of hydraulic and pneumatic systems.",
    },
    {
      icon: <FaBolt size={36} className="text-primary" />,
      title: "Emergency Breakdown Support",
      desc: "Quick-response breakdown services to minimize downtime.",
    },
    {
      icon: <FaShieldAlt size={36} className="text-primary" />,
      title: "AMC & Preventive Maintenance",
      desc: "Annual maintenance contracts to ensure smooth and efficient operations.",
    },
  ];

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
      

  
    <section className="py-5 bg-light" id="services" data-aos="slide-right">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Our Services</h2>
        <p className="text-dark mb-5">
          We provide complete mechanical solutions with precision and reliability.
        </p>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <div className="mb-3">{service.icon}</div>
                <h5 className="fw-bold">{service.title}</h5>
                <p className="text-dark">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 
<section className="py-5 bg-light" id="inquiry" data-aos="slide-left">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Inquiry Form</h2>
          <p className="text-dark">
            Tell us your requirements and we’ll get back to you with the best solution.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="p-4 bg-white rounded shadow-sm">
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+91 98875 43210"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Service Required</label>
                    <select className="form-select" required>
                      <option value="">Select a service</option>
                      <option>CNC Machining</option>
                      <option>Welding & Fabrication</option>
                      <option>Machine Maintenance</option>
                      <option>Custom Machine Design</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Your Message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Tell us more about your requirements"
                      required
                    ></textarea>
                  </div>
                  <div className="col-12 text-center">
                    <button type="submit" className="btn btn-primary px-5">
                      Submit Inquiry
                    </button>
                  </div>
                </div>
              </form>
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
  
  export default Service;
