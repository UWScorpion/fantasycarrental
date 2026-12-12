import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import Hero from '../components/Hero';
import Banner from '../components/Banner';
import Title from '../components/Title';
import Footer from '../components/Footer';

const reviews = [
  {
    name: 'Elena Rostova',
    role: 'Creative Director • Los Angeles',
    car: 'Flagship Exotic',
    rating: 5,
    quote:
      'The car arrived at our hotel gleaming like it just left the showroom floor. Seamless handoff, zero paperwork friction, and an unforgettable weekend drive up Pacific Coast Highway.'
  },
  {
    name: 'Marcus Vance',
    role: 'Managing Partner • San Francisco',
    car: 'Signature Spyder',
    rating: 5,
    quote:
      'Fantasy Car Rental sets the bar for executive mobility. Their concierge coordinated curbside delivery at the private terminal within ten minutes of landing.'
  },
  {
    name: 'Sophia Chen',
    role: 'Architectural Designer • New York',
    car: 'Premium C',
    rating: 5,
    quote:
      'Immaculate interior, transparent pricing with no surprise fees, and genuinely attentive 24/7 support when I needed to extend my reservation by two days.'
  },
  {
    name: 'David Morales',
    role: 'Founder • Austin',
    car: 'Luxury B',
    rating: 5,
    quote:
      'Rented for our anniversary dinner in Beverly Hills. Every detail—from the pre-set navigation to the spotless detailing—felt bespoke and effortless.'
  },
  {
    name: 'Claire Bennett',
    role: 'Film Producer • Malibu',
    car: 'Executive Hybrid',
    rating: 5,
    quote:
      'Even their everyday executive tier receives the exact same five-star treatment as their exotics. Quiet, spotless, and remarkably smooth for a week of location scouting.'
  },
  {
    name: 'Julian Park',
    role: 'Venture Investor • Miami',
    car: 'Luxury A',
    rating: 5,
    quote:
      'I have rented from luxury fleets worldwide, and Fantasy stands out for vehicle condition and speed. Easily my go-to whenever I am in town.'
  }
];

export default function Testimonials() {
  return (
    <>
      <Hero hero="testimonialsHero">
        <Banner
          eyebrow="Client Stories"
          title="Trusted by Discerning Drivers"
          subtitle="Real experiences from executives, travelers, and automotive enthusiasts who choose Fantasy."
        />
      </Hero>

      <section className="testimonials-section">
        <div className="trust-metrics">
          <div className="trust-metric">
            <strong>4.9 / 5.0</strong>
            <span>Average Client Rating</span>
          </div>
          <div className="trust-metric">
            <strong>1,200+</strong>
            <span>White-Glove Deliveries</span>
          </div>
          <div className="trust-metric">
            <strong>98%</strong>
            <span>Returning Clients</span>
          </div>
        </div>

        <Title
          eyebrow="Verified Reviews"
          title="What Our Clients Say"
          subtitle="Every reservation is backed by our showroom-condition promise and dedicated concierge care."
        />

        <div className="testimonials-grid">
          {reviews.map((review, index) => (
            <article key={index} className="testimonial-card">
              <div className="testimonial-top">
                <FaQuoteLeft className="quote-icon" />
                <div className="star-row" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
              <p className="testimonial-quote">“{review.quote}”</p>
              <div className="testimonial-footer">
                <div>
                  <h5>{review.name}</h5>
                  <span>{review.role}</span>
                </div>
                <span className="testimonial-car-pill">{review.car}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="section-cta">
          <Link to="/cars" className="btn-primary">
            Experience the Fleet Yourself
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
