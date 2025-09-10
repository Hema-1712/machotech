 import React, { useEffect , useState} from 'react';
 import '../assets/style/style.css';
 import icon from '../assets/images/logo.png';
 import { Link } from 'react-router-dom';
 import AOS from 'aos';
 import 'aos/dist/aos.css';
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.bundle.min.js';
  import image1 from '../assets/images/m13.avif';
  import image2 from '../assets/images/m14.avif';
 import image3 from '../assets/images/m15.avif';
 import image4 from '../assets/images/m16.avif';
 import image5 from '../assets/images/m17.avif';
 import image6 from '../assets/images/s1.avif';
 import image7 from '../assets/images/s2.avif';
 import image8 from '../assets/images/s3.avif';
 import image9 from '../assets/images/s4.avif';
 import image10 from '../assets/images/s5.avif';
 import image11 from '../assets/images/s6.avif';
 import image12 from '../assets/images/s7.avif';
  import image13 from '../assets/images/s8.avif';
 import image14 from '../assets/images/s9.avif';
 import image15 from '../assets/images/s10.avif';

 function Metal() {
   useEffect(() => {
     AOS.init({
       duration: 1000, // animation duration
       once: true,     // animation only once
     });
   }, []);
    const machines = [
     {
       name: "Plate Rolling Machines",
       image: image1,
       description: "High-precision CNC lathe for turning operations with maximum accuracy.",
     },
     {
       name: "Pipe/Profile Machines",
       image: image2,
       description: "Advanced milling machine for complex cutting and shaping operations.",
     },
     {
       name: "Laser Machines",
       image: image3,
       description: "Robust hydraulic press for forming, punching, and metal shaping applications.",
     },
     {
       name: "Press Machines",
       image: image4,
       description: "State-of-the-art welding station for durable fabrication work.",
     },
     {
       name: "Hacksaw Machines",
       image: image5,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "Electric Tapping Mchines",
       image: image6,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "Universal Cutter Grinders",
       image: image7,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "Drill Bit Re-sharpener",
       image: image8,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "End Mill Re-Sharpner",
       image: image9,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "Screw Tap Re-sharpener",
       image: image10,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "Complex Re-sharpener",
       image: image11,
       description: "State-of-the-art welding station for durable fabrication work.",
     },{
       name: "Chamfer",
       image: image12,
       description: "State-of-the-art welding station for durable fabrication work.",
     },
     ,{
       name: "Lathe Tool Grinder",
       image: image13,
       description: "State-of-the-art welding station for durable fabrication work.",
     },,{
       name: "Saw Blade Sharpener",
       image: image14,
       description: "State-of-the-art welding station for durable fabrication work.",
     },,{
       name: "Universal Drill Grinder",
       image: image15,
       description: "State-of-the-art welding station for durable fabrication work.",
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
          <section
        className="container-fluid d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundColor: "#333",
          height: "50vh",
        }}
      >
        <div className="p-5">
          <h1 className="display-4 fw-bold">Our Metal Fabrication</h1>
          <p className="lead">Explore our advanced machines and tools</p>
        </div>
      </section>

      {/* Machines Grid */}
      <section className="py-5 bg-light" id="machines">
        <div className="container">
          <h2 className="fw-bold mb-4 text-center">Our Machines</h2>
          <p className="text-dark text-center mb-5">We use state-of-the-art machinery for precision and efficiency.</p>

          <div className="row g-4">
            {machines.map((machine, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={machine.image}
                    className="img-fluid"
                    alt={machine.name}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title fw-bold">{machine.name}</h5>
                    <p className="card-text text-dark">{machine.description}</p>
                  </div>
                </div>
              </div>
            ))}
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
  
  export default Metal;
  ``