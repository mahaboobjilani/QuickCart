// src/stores/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import cartIcon from '/assets/cart-icon.jpeg'; // Make sure this exists
import '../stores/styles/Footer.css';
import { useUser } from '../stores/context/UserContext';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const {user} = useUser();
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Branding / About */}
        <div className="footer-section about">
          <div className="footer-logo">
            <img src={cartIcon} alt="QuickCart Logo" className="footer-logo-img" />
            <h2>QuickCart</h2>
          </div>
          <p>Your one-stop shop for electronics, fashion, and home appliances.</p>
        </div>

        {/* Navigation Links */}
        <div className="footer-section links">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/mobiles">Mobiles</Link></li>
            <li><Link to="/computers">Computers</Link></li>
            <li><Link to="/watch">Watches</Link></li>
            <li><Link to="/fridge">Fridge</Link></li>
            <li><Link to="/kitchen">Kitchen</Link></li>
            <li><Link to="/furniture">Furniture</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/woman">Woman</Link></li>
          </ul>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            {
              user && (
                <li><Link to="/profile">Profile</Link></li>
              )
            }
            <li><Link to="/contact">Contact </Link></li>
            <li><Link to="/termsandconditions">Terms and Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>Email: support@quickcart.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Bengaluru, India</p>
        </div>

        {/* Social Media Icons */}
        <div className="footer-section social">
  <h3>Follow Us</h3>
  <div className="social-icons">
    <a href="https://facebook.com" target="_blank" rel="noreferrer">
      <Facebook size={20} />
    </a>
    <a href="https://twitter.com" target="_blank" rel="noreferrer">
      <Twitter size={20} />
    </a>
    <a href="https://instagram.com" target="_blank" rel="noreferrer">
      <Instagram size={20} />
    </a>
    <a href="https://linkedin.com" target="_blank" rel="noreferrer">
      <Linkedin size={20} />
    </a>
  </div>
</div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} QuickCart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
