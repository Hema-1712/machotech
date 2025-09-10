 import React, { useEffect , useState} from 'react';
 import '../assets/style/style.css';
 import icon from '../assets/images/logo.png';
 import { Link } from 'react-router-dom';
 import AOS from 'aos';
 import { FaCog, FaWrench, FaHammer, FaTools,FaIndustry,FaProjectDiagram,FaUsers,FaAward } from "react-icons/fa";
 import profileImg from '../assets/images/logo.png';

 import 'aos/dist/aos.css';
 import 'bootstrap/dist/css/bootstrap.min.css';
 import 'bootstrap/dist/js/bootstrap.bundle.min.js';
 import heroImg from '../assets/images/h1.jpg';
 function Home() {
   useEffect(() => {
     AOS.init({
       duration: 1000, // animation duration
       once: true,     // animation only once
     });
   }, []);
   const services = [
    { icon: <FaCog size={36} className="text-primary" />, title: "CNC Machining", desc: "High-precision CNC machining for components across multiple industries." },
    { icon: <FaHammer size={36} className="text-primary" />, title: "Welding & Fabrication", desc: "Durable and custom welding, fabrication, and structural works." },
    { icon: <FaWrench size={36} className="text-primary" />, title: "Machine Maintenance", desc: "Repair, servicing, and preventive maintenance for all types of machinery." },
    { icon: <FaTools size={36} className="text-primary" />, title: "Custom Machine Design", desc: "Tailor-made machinery solutions to meet your specific requirements." },
   ]
    const stats = [
    { icon: <FaIndustry size={36} className="text-primary" />, number: "15+", label: "Years of Experience" },
    { icon: <FaProjectDiagram size={36} className="text-primary" />, number: "1000+", label: "Projects Completed" },
    { icon: <FaUsers size={36} className="text-primary" />, number: "500+", label: "Happy Clients" },
    { icon: <FaAward size={36} className="text-primary" />, number: "10+", label: "Industry Awards" },
  ]
  const faqs = [
  {
    question: "What types of machinery do you service?",
    answer: "We service a wide range of machinery including CNC machines, milling machines, hydraulic presses, lathes, and welding stations.",
  },
  {
    question: "Do you provide on-site maintenance?",
    answer: "Yes, we offer on-site maintenance and repair services to minimize downtime and ensure smooth operations.",
  },
  {
    question: "Can you customize machines for our requirements?",
    answer: "Absolutely! We provide custom machine design and fabrication based on your specific needs.",
  },
  {
    question: "Do you supply spare parts for machines?",
    answer: "Yes, we supply genuine spare parts and components for all types of machinery.",
  },
  {
    question: "Do you offer Annual Maintenance Contracts (AMC)?",
    answer: "Yes, we offer AMC services to ensure regular maintenance and long-term performance of your machinery.",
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
         
      {/* Hero Section */}
      <section
        className="container-fluid d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h1 className="display-4 fw-bold">MACHOTECH</h1>
          <p className="lead mb-4">
            Precision Engineering | Custom Fabrication | Reliable Maintenance
          </p>
          <a href="#contact" className="btn btn-primary btn-lg">
            Request a Quote
          </a>
        </div>
      </section>
        <section className="py-5 bg-light" id="services">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Services</h2>
          <p className="text-dark mb-5">We provide complete mechanical solutions with precision and reliability.</p>
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
                  <div className="mb-3">{service.icon}</div>
                  <h5 className="fw-bold">{service.title}</h5>
                  <p className="text-dark">{service.desc}</p>

                </div>

              </div>
            ))}
                                          <Link to="/service" className="btn btn-primary mt-3  mb-5 px-4  justify-content-center">EXPLORE MORE</Link>

          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-5" id="profile">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img src={profileImg} alt="Workshop Profile" className="img-fluid rounded shadow" />
            </div>
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4">Company Profile</h2>
              <p className="text-dark"><strong>MACHOTECH</strong> delivers world-class machining, fabrication, and maintenance solutions with precision and reliability.</p>

              <div className="mb-4">
                <h4 className="fw-bold">Core Values</h4>
                <ul className="list-unstyled text-dark">
                  <li>✅ Integrity & Trust</li>
                  <li>✅ Innovation & Technology</li>
                  <li>✅ Safety First</li>
                  <li>✅ Customer Focus</li>
                  <li>✅ Sustainability & Responsibility</li>
                </ul>
              </div>

              <div className="mb-4">
                <h4 className="fw-bold">Achievements</h4>
                <ul className="list-unstyled text-dark">
                  <li>🏆 15+ Years in the Industry</li>
                  <li>🏆 1000+ Successful Projects</li>
                  <li>🏆 ISO 9001:2015 Certified</li>
                  <li>🏆 Clients in Automobile, Aerospace, Energy, Heavy Engineering</li>
                </ul>
              </div>

              <div>
                <h4 className="fw-bold">Facilities</h4>
                <ul className="list-unstyled text-dark">
                  <li>⚙️ CNC Machining Centers</li>
                  <li>⚙️ Precision Welding & Fabrication Shop</li>
                  <li>⚙️ Hydraulic & Pneumatic Testing Lab</li>
                  <li>⚙️ Quality Control & Inspection Unit</li>
                  <li>⚙️ Spare Parts & Storage Facility</li>
                </ul>
              </div>

              <Link to="/service" className="btn btn-primary mt-3 px-4">Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>


    <section className="py-5 bg-light" id="faq">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">Frequently Asked Questions</h2>
        <p className="text-muted text-center mb-5">
          Find answers to the most common questions about our services and machinery.
        </p>

        <div className="accordion" id="faqAccordion">
          {faqs.map((faq, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                  aria-expanded={index === 0 ? "true" : "false"}
                  aria-controls={`collapse${index}`}
                >
                  {faq.question}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                aria-labelledby={`heading${index}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


      {/* Stats Section */}
      <section className="py-5  text-white" id="stats">
        <div className="container text-center">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div className="col-6 col-md-3" key={index}>
                <div className="p-4 bg-dark border rounded shadow-sm h-100">
                  <div className="mb-2">{stat.icon}</div>
                  <h3 className="fw-bold text-light">{stat.number}</h3>
                  <p className="mb-0  text-light">{stat.label}</p>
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
  
  export default Home;
  