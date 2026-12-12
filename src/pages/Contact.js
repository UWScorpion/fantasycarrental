import React, { useState, useContext } from 'react';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaCheckCircle
} from 'react-icons/fa';
import Hero from '../components/Hero';
import Banner from '../components/Banner';
import Title from '../components/Title';
import Footer from '../components/Footer';
import { CarContext } from '../context';

export default function Contact() {
  const { cars } = useContext(CarContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Hero hero="contactHero">
        <Banner
          eyebrow="24/7 Concierge Desk"
          title="Contact Our Specialists"
          subtitle="Bespoke fleet reservations, airport curbside delivery, and corporate accounts—tailored to your itinerary."
        />
      </Hero>

      <section className="contact-section">
        <Title
          eyebrow="Get in Touch"
          title="How Can We Assist You?"
          subtitle="Reach our concierge team directly or send a reservation inquiry below."
        />

        <div className="contact-grid">
          <div className="contact-info-stack">
            <div className="contact-info-card">
              <div className="contact-icon-wrap">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h5>Flagship Showroom</h5>
                <p>8800 Wilshire Blvd, Suite 100<br />Beverly Hills, CA 90211</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-wrap">
                <FaPhoneAlt />
              </div>
              <div>
                <h5>24/7 Concierge Line</h5>
                <p>+1 (800) 555-0199<br />Direct WhatsApp &amp; SMS available</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-wrap">
                <FaEnvelope />
              </div>
              <div>
                <h5>Email Inquiries</h5>
                <p>concierge@fantasycarrental.com<br />Average response under 15 minutes</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-wrap">
                <FaClock />
              </div>
              <div>
                <h5>Showroom &amp; Delivery Hours</h5>
                <p>Showroom: Daily 8:00 AM – 9:00 PM<br />Airport &amp; Hotel Delivery: 24/7</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <FaCheckCircle className="success-icon" />
                <h4>Inquiry Received</h4>
                <p>
                  Thank you, <strong>{formData.name}</strong>. A dedicated Fantasy
                  concierge specialist will reach out to <strong>{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', vehicle: '', message: '' });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h4>Send a Concierge Inquiry</h4>
                <div className="form-row-2">
                  <div className="booking-field">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jordan Taylor"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="booking-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="jordan@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="booking-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (310) 555-0142"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="booking-field">
                    <label htmlFor="contact-vehicle">Vehicle of Interest</label>
                    <select
                      id="contact-vehicle"
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                    >
                      <option value="">General Inquiry / Not Sure Yet</option>
                      {cars.map(car => (
                        <option key={car.id} value={car.name}>
                          {car.name} (${car.price}/day)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="booking-field">
                  <label htmlFor="contact-message">Trip Details &amp; Requests</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Tell us your preferred dates, delivery location (hotel, residence, or airport), and any special requests..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-primary full-width">
                  Send Concierge Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
