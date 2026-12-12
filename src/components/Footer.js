import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa';
import logo from '../images/logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-center">
        <div className="footer-col footer-brand">
          <Link to="/">
            <img src={logo} alt="Fantasy Car Rental" className="footer-logo" />
          </Link>
          <p>
            Premier exotic, executive, and everyday vehicle rentals with
            white-glove concierge delivery and transparent pricing.
          </p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookSquare />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Navigation</h5>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cars">Our Fleet</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/contact">Contact Concierge</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Fleet Tiers</h5>
          <ul>
            <li><Link to="/cars">Luxury Exotics</Link></li>
            <li><Link to="/cars">Premium Grand Tourers</Link></li>
            <li><Link to="/cars">Executive &amp; Basic</Link></li>
            <li><Link to="/contact">Airport Curbside Delivery</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Concierge Desk</h5>
          <ul className="footer-contact-list">
            <li>
              <FaMapMarkerAlt /> 8800 Wilshire Blvd, Beverly Hills, CA
            </li>
            <li>
              <FaPhoneAlt /> +1 (800) 555-0199
            </li>
            <li>
              <FaEnvelope /> concierge@fantasycarrental.com
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Fantasy Car Rental. All rights reserved.</p>
      </div>
    </footer>
  );
}
