import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaArrowRight } from 'react-icons/fa';
import Hero from '../components/Hero';
import Banner from '../components/Banner';
import Footer from '../components/Footer';
import Services from '../components/Services';
import FeaturedCars from '../components/FeaturedCars';

const Home = () => {
  return (
    <>
      <Hero>
        <div className="hero-inner">
          <Banner
            eyebrow="Premier Exotic & Executive Fleet"
            title="Drive the Extraordinary"
            subtitle="Curated luxury, grand touring, and executive vehicles delivered directly to your door—starting at $99/day."
          >
            <Link to="/cars" className="btn-primary">
              Explore Fleet <FaArrowRight />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Concierge
            </Link>
          </Banner>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>13+</strong>
              <span>Curated Vehicles</span>
            </div>
            <div className="hero-stat">
              <strong>24/7</strong>
              <span>White-Glove Concierge</span>
            </div>
            <div className="hero-stat">
              <strong>4.9 <FaStar className="stat-star" /></strong>
              <span>Client Satisfaction</span>
            </div>
            <div className="hero-stat">
              <strong>60-Pt</strong>
              <span>Pre-Trip Inspection</span>
            </div>
          </div>
        </div>
      </Hero>

      <FeaturedCars />
      <Services />

      <section className="cta-band">
        <div className="cta-band-inner">
          <span className="section-eyebrow">Bespoke Rentals</span>
          <h2>Ready for an Unforgettable Arrival?</h2>
          <p>
            Whether it is a weekend getaway, red-carpet event, or executive roadshow,
            our specialists match you with the exact vehicle and deliver it on your timeline.
          </p>
          <div className="cta-band-actions">
            <Link to="/cars" className="btn-primary">
              Browse Available Cars
            </Link>
            <Link to="/testimonials" className="btn-secondary">
              Read Client Reviews
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
