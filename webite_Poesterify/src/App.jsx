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
          <a href="#home">
            <img src="img/logo.png" alt="Posterify" />
          </a>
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

        <a href="#contact" className="order-btn">Order Now</a>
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
              {/* Ganti button menjadi tag 'a' dan tambahkan href ke ID portofolio */}
              <a href="#portofolio" className="btn btn-white">View Portofolio</a>
              
              {/* Jika Get Started ingin diarahkan ke Contact, ganti juga ke #contact */}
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
            {/* --- KARTU 1 --- */}
            <div className="portfolio-card">
              <img src="/img/poster lingkungan.png" alt="Poster Lingkungan" />
              {/* Tambahkan div overlay ini di bawah img */}
              <div className="portfolio-overlay">
                <h3>Poster Lingkungan</h3>
                <p>Kampanye kreatif untuk menjaga kelestarian alam dan penghijauan.</p>
              </div>
            </div>

            {/* --- KARTU 2 --- */}
            <div className="portfolio-card">
              <img src="/img/poster literasi.png" alt="Poster Literasi" />
              <div className="portfolio-overlay">
                <h3>Poster Literasi</h3>
                <p>Mengajak pelajar dan generasi muda untuk lebih mencintai dunia membaca.</p>
              </div>
            </div>

            {/* --- KARTU 3 --- */}
            <div className="portfolio-card">
              <img src="/img/Poster tugas.png" alt="Poster Tugas" />
              <div className="portfolio-overlay">
                <h3>Poster Religi</h3>
                <p>Poster berisi pesan kebaikan untuk membentuk pribadi yang beriman.</p>
              </div>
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
                  <div className="icon"><i className="fa-solid fa-envelope" style={{ color: '#5091e3' }}></i></div>
                  <div>
                    <h4>Email Us</h4>
                    <p>support@posterify.com</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="icon"><i className="fa-brands fa-instagram" style={{ color: '#5091e3' }}></i></div>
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

      <footer className="footer">
        <div className="footer-container">
          {/* BRAND COLUMN */}
          <div className="footer-brand">
            <h2 className="footer-logo-text">POSTER<span>IFY.</span></h2>
            <p>Elevating your brand through professional and creative poster design. We turn your vision into visual masterpieces.</p>
            <div className="social-links">
              <a href="#"><i className="fa-brands fa-instagram"></i></a>
              <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#"><i className="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>

          {/* LINKS COLUMNS */}
          <div className="footer-group">
            <div className="footer-links">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#portofolio">Portfolio</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Contact Us</h4>
              <ul>
                <li><a href="mailto:support@posterify.com">support@posterify.com</a></li>
                <li><a href="#">@posterify.id</a></li>
                <li><a href="#">Special Region of Yogyakarta, Indonesia</a></li>
              </ul>
            </div>
          </div>

          {/* NEWSLETTER */}
          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to get our latest design trends.</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Email Address" />
              <button><i className="fa-solid fa-envelope"></i></button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Posterify Studio. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;