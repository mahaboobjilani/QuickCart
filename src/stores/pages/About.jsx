import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/About.css';

const AboutPage = () => {
  return (
    <div className="about">
      {/* Intro Section */}
      <section className="about-hero">
        <div className="about-hero-text">
          <h1>About QuickCart</h1>
          <p>Your trusted partner in smart, fast, and reliable shopping.</p>
        </div>
        <div className="about-hero-img">
          <img src="/assets/banner-1.png" alt="About QuickCart" />
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          At <strong>QuickCart</strong>, we aim to revolutionize online shopping by delivering quality products
          at lightning speed with unbeatable service. Whether it’s electronics, fashion, or home essentials—we make sure you get what you need, when you need it.
        </p>
      </section>

      {/* Core Values */}
      <section className="about-section values">
        <h2>What We Stand For</h2>
        <div className="values-grid">
          <div className="value-card">
            <img src="/assets/fast-delivery.jpeg" width={100} height={100} alt="Fast Delivery" />
            <h4>Speed</h4>
            <p>Super-fast delivery on every order, no matter where you are.</p>
          </div>
          <div className="value-card">
            <img src="/assets/quality.jpeg" alt="Top Quality" />
            <h4>Quality</h4>
            <p>We partner with trusted brands to ensure only the best reaches you.</p>
          </div>
          <div className="value-card">
            <img src="/assets/customer-support.jpeg" alt="Customer First" />
            <h4>Support</h4>
            <p>24/7 customer support that genuinely cares about your experience.</p>
          </div>
        </div>
      </section>

      {/* Team or Story */}
      <section className="about-section story">
        <h2>Our Journey</h2>
        <p>
          Started in 2024, QuickCart began with a small team of tech enthusiasts and retail experts
          who believed that online shopping in India could be much faster and more personal. Since then, we've grown into a trusted name serving thousands across the country.
        </p>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Ready to Experience QuickCart?</h2>
        <p>Join thousands of happy customers shopping smarter, faster, and better.</p>
        <Link to="/signup" className="cta-btn">Create Your Account</Link>
      </section>
    </div>
  );
};

export default AboutPage;
