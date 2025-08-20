import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Contact.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const ContactPage = () => {
  const testimonials = [
    {
      name: 'Akshay Mehra',
      review: 'QuickCart’s service is top-tier. Super fast delivery!',
      avatar: '/assets/human-1.jpeg',
    },
    {
      name: 'Divya Singh',
      review: 'I loved the product selection. Customer service is great too!',
      avatar: '/assets/human-2.jpeg',
    },
    {
      name: 'Ravi Patel',
      review: 'Very reliable. I use QuickCart every month!',
      avatar: '/assets/human-3.jpeg',
    },
  ];

  const partners = [
    '/assets/amazon.jpeg',
    '/assets/apple.png',
    '/assets/flipkart.jpeg',
    '/assets/meesho.png',
  ];

  return (
    <div className="contact-page">
      {/* Hero */}
      <header className="contact-hero">
        <h1>Contact QuickCart</h1>
        <p>We're here to help. Reach out with any questions, feedback or support needs.</p>
      </header>

      {/* Contact Info */}
      <section className="contact-section contact-grid">
        <div className="contact-card">
          <h3>📍 Address</h3>
          <p>QuickCart HQ<br />14 MG Road, Bengaluru, India - 560001</p>
        </div>
        <div className="contact-card">
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>
        <div className="contact-card">
          <h3>✉️ Email</h3>
          <p>support@quickcart.com</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-section contact-form-section">
        <h2>Send Us a Message</h2>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
          </div>
          <textarea placeholder="Your Message" rows="5" required />
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Testimonials */}
      <section className="contact-section testimonials-section">
        <h2>What Our Customers Say</h2>
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 5000 }}
          loop
          className="testimonial-swiper"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-card">
                <img src={t.avatar} alt={t.name} />
                <p>"{t.review}"</p>
                <h4>- {t.name}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Trusted Brands */}
      <section className="contact-section partners-section">
        <h2>Trusted by Leading Brands</h2>
        <div className="brands-grid">
          {partners.map((logo, index) => (
            <img src={logo} alt={`Brand ${index}`} key={index} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="contact-cta">
        <h2>Ready to Start Shopping?</h2>
        <p>Join thousands of customers using QuickCart for fast, reliable shopping.</p>
        <Link to="/signup" className="cta-btn">Create Your Account</Link>
      </section>
    </div>
  );
};

export default ContactPage;
