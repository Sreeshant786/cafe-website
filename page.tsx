'use client';

import React, { useEffect, useRef } from 'react';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Testimonial Slider
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-card');
    const showSlide = (n: number) => {
      slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === n) slide.classList.add('active');
      });
    };
    
    const interval = setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 5000);
    showSlide(currentSlide);

    // Mobile Nav
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    hamburger?.addEventListener('click', () => {
      nav?.classList.toggle('active');
      hamburger?.classList.toggle('open');
    });

    return () => {
      clearInterval(interval);
    };
  }, []);

  const menuItems = [
    { name: 'Mexican Nachos', price: '₹249', img: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=500' },
    { name: 'Pasta Primavera', price: '₹320', img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=500' },
    { name: 'Margherita Pizza', price: '₹399', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=500' },
    { name: 'Cappuccino Special', price: '₹180', img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=500' },
    { name: 'Chicken Manchurian', price: '₹280', img: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=500' },
    { name: 'Garden Fresh Salad', price: '₹210', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500' },
    { name: 'Paneer Tikka Pizza', price: '₹449', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500' },
    { name: 'Truffle Brownie', price: '₹150', img: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=500' },
  ];

  const galleryItems = [
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1466633314979-4550d4bd031b?q=80&w=600&auto=format&fit=crop',
  ];

  return (
    <>
      <header>
        <a href="#" className="logo">🌿 Brambles Cafe</a>
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="hero" ref={heroRef}>
          <div className="hero-content">
            <h1>Savor the Moment at Brambles</h1>
            <p>Cozy vibes, authentic flavors, and the best coffee in Kalyan West.</p>
            <div className="hero-btns">
              <a href="#menu" className="btn btn-primary">View Menu</a>
              <a href="#contact" className="btn btn-secondary">Book a Table</a>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="about-container">
            <div className="about-img-box">
              <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" alt="Cafe Interior" className="about-img" />
            </div>
            <div className="about-text">
              <h2 className="section-title" style={{ textAlign: 'left' }}>Our Story</h2>
              <p>Located in the heart of Kalyan West, Brambles Cafe is more than just a place to eat. It's a sanctuary for food lovers. Whether you're craving authentic Italian pasta, cheesy pizzas, or spicy Chinese delicacies, we have something to delight your palate.</p>
              <br />
              <p>We pride ourselves on using fresh ingredients, traditional recipes, and a dash of love in every dish we serve.</p>
              <br />
              <a href="#menu" className="btn btn-primary">Discover More</a>
            </div>
          </div>
        </section>

        <section id="menu" className="menu">
          <h2 className="section-title">Our Signature Menu</h2>
          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <div className="menu-card" key={index}>
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p className="price">{item.price}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="gallery">
          <h2 className="section-title">Visual Feast</h2>
          <div className="gallery-grid">
            {galleryItems.map((img, index) => (
              <div className="gallery-item" key={index}>
                <img src={img} alt={`Gallery ${index}`} />
              </div>
            ))}
          </div>
        </section>

        <section id="testimonials" className="testimonials">
          <h2 className="section-title">What Our Guests Say</h2>
          <div className="testimonial-slider">
            <div className="testimonial-card">
              <p>"The best pasta I've had in Kalyan! The ambiance is so cozy and 3D effects on the menu are actually real life vibes."</p>
              <br />
              <strong>- Rahul Sharma</strong>
            </div>
            <div className="testimonial-card">
              <p>"Love their Margherita pizza. Super thin crust and authentic taste. A must visit place near Birla College."</p>
              <br />
              <strong>- Priya Patil</strong>
            </div>
            <div className="testimonial-card">
              <p>"Coffee here is soul-soothing. Great place for working or hanging out with friends."</p>
              <br />
              <strong>- Aman Gupta</strong>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2 className="section-title">Find Us</h2>
          <div className="contact-container">
            <div className="contact-form">
              <h3>Book a Table</h3>
              <br />
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label>Phone / Email</label>
                <input type="text" placeholder="Your Contact Info" />
              </div>
              <div className="form-group">
                <label>Number of Guests</label>
                <input type="number" placeholder="Guests" min="1" />
              </div>
              <div className="form-group">
                <label>Date & Time</label>
                <input type="datetime-local" />
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }}>Reserve Now</button>
            </div>
            <div className="map-box">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.452601700673!2d73.13880431490333!3d19.24357498699401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be79589d7d2427b%3A0xc4842d09594e9f54!2sBirla%20College%20Rd%2C%20Kalyan%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1625642457492!5m2!1sen!2sin" 
                allowFullScreen={true} 
                loading="lazy">
              </iframe>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="social-links">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-linkedin-in"></i></a>
        </div>
        <p>&copy; 2024 Brambles Cafe. All rights reserved.</p>
        <p>Birla College Road, Kalyan West, Mumbai, India</p>
      </footer>
    </>
  );
}
