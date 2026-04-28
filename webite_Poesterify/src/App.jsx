import React, { useState } from 'react';
import './App.css';

function App() {
  // Logic untuk mencatat menu mana yang aktif
  const [activeNav, setActiveNav] = useState('#home');

  return (
    <div className="App">

      {/* NAVBAR */}
      <header className="header">
        <div className="logo">
          <img src="img/logo.png" alt="Posterify" />
        </div>

        <nav className="navbar">
          {/* Class 'active' akan muncul jika activeNav sesuai dengan href-nya */}
          <a 
            href="#home" 
            className={activeNav === '#home' ? 'active' : ''} 
            onClick={() => setActiveNav('#home')}
          >Home</a>
          
          <a 
            href="#portofolio" 
            className={activeNav === '#portofolio' ? 'active' : ''} 
            onClick={() => setActiveNav('#portofolio')}
          >Portofolio</a>
          
          <a 
            href="#pricing" 
            className={activeNav === '#pricing' ? 'active' : ''} 
            onClick={() => setActiveNav('#pricing')}
          >Pricing</a>
          
          <a 
            href="#contact" 
            className={activeNav === '#contact' ? 'active' : ''} 
            onClick={() => setActiveNav('#contact')}
          >Contact</a>
        </nav>

        <button className="order-btn">Order Now</button>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-container">
          <div className="hero-content">
            <h1>
              Why Choose <br />
              <span className="highlight">Posterify?</span>
            </h1>
            <p>Check out some of our recent poster designs</p>

            <div className="hero-buttons">
              <button className="btn btn-white">View Portofolio</button>
              <button className="btn btn-outline">Get Started</button>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img src="img/hero-web.png" alt="Hero" className="hero-man" />
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h2>500+</h2>
            <p>Poster Created</p>
          </div>

          <div className="stat-card">
            <h2>100+</h2>
            <p>Happy Clients</p>
          </div>

          <div className="stat-card">
            <h2>95%</h2>
            <p>Satisfaction</p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="portofolio" className="portfolio">
        <div className="container">
          <div className="portfolio-header">
            <h2>Our <span>Portofolio</span></h2>
            <p>Explore our latest designs crafted with passion and creativity</p>
          </div>

          <div className="portfolio-grid">
            <div className="portfolio-card">
              <img src="/img/poster lingkungan.png" alt="Poster Lingkungan" />
            </div>
            <div className="portfolio-card">
              <img src="/img/poster literasi.png" alt="Poster Literasi" />
            </div>
            <div className="portfolio-card">
              <img src="/img/Poster tugas.png" alt="Poster Tugas" />
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="pricing-header">
            <h2>Choose Your <span>Package</span></h2>
            <p>Flexible pricing options design to meet your creative needs</p>
          </div>

          <div className="pricing-grid">
            <div className="price-card">
              <div className="price-header">Basic</div>
              <div className="price-body">
                <h3>Rp 15k <span>/Project</span></h3>
                <ul>
                  <li><span className="check">✓</span> 1 Custom Poster Design</li>
                  <li><span className="check">✓</span> 2 Revisions</li>
                  <li><span className="check">✓</span> Digital Files (JPG, PNG)</li>
                </ul>
              </div>
            </div>

            <div className="price-card featured">
              <div className="badge">Most Popular</div>
              <div className="price-header">Standart</div>
              <div className="price-body">
                <h3>Rp 25k <span>/Project</span></h3>
                <ul>
                  <li><span className="check">✓</span> 2 Custom Poster Design</li>
                  <li><span className="check">✓</span> 4 Revisions</li>
                  <li><span className="check">✓</span> All File Format</li>
                </ul>
              </div>
            </div>

            <div className="price-card">
              <div className="price-header">Premium</div>
              <div className="price-body">
                <h3>Rp 35k <span>/Project</span></h3>
                <ul>
                  <li><span className="check">✓</span> 3 Custom Poster Design</li>
                  <li><span className="check">✓</span> 6 Revisions</li>
                  <li><span className="check">✓</span> All File Format</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-wrapper">
            
            <div className="contact-info">
              <h2>Get In <span>Touch</span></h2>
              <p>Have a project in mind? We'd love to hear from you and help bring your ideas to life.</p>
              
              <div className="info-items">
                <div className="info-item">
                  <div className="icon">📧</div>
                  <div>
                    <h4>Email Us</h4>
                    <p>support@posterify.com</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="icon">📸</div>
                  <div>
                    <h4>Instagram</h4>
                    <p>@posterify.id</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="Your Name" />
                </div>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="example@mail.com" />
                </div>
                <div className="input-group">
                  <label>Message</label>
                  <textarea placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="send-btn">Send Message</button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default App;