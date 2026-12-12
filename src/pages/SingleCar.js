import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import {
  FaChevronLeft,
  FaUsers,
  FaCog,
  FaGasPump,
  FaPaw,
  FaSmoking,
  FaCheckCircle,
  FaShieldAlt
} from 'react-icons/fa';
import defaultBcg from '../images/car-1.jpeg';
import Banner from '../components/Banner';
import Footer from '../components/Footer';
import { CarContext } from '../context';
import StyledHero from '../components/StyledHero';

export default class SingleCar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      slug: this.props.match.params.slug,
      defaultBcg,
      activeImgIndex: 0,
      days: 3,
      pickupDate: '',
      customerName: '',
      customerEmail: '',
      reserved: false
    };
  }

  static contextType = CarContext;

  handleReservation = e => {
    e.preventDefault();
    this.setState({ reserved: true });
  };

  render() {
    const { getCar } = this.context;
    const car = getCar(this.state.slug);

    if (!car) {
      return (
        <>
          <div className="error-page-box">
            <h3>Vehicle Not Found</h3>
            <p>The vehicle you are looking for is currently unavailable or has been moved.</p>
            <Link to="/cars" className="btn-primary">
              Back to Fleet
            </Link>
          </div>
          <Footer />
        </>
      );
    }

    const {
      name,
      type,
      description,
      capacity,
      price,
      extras,
      smoking,
      pets,
      transmission,
      fuel,
      images
    } = car;

    const activeImage = images[this.state.activeImgIndex] || this.state.defaultBcg;
    const totalEstimate = price * this.state.days;

    return (
      <>
        <StyledHero img={images[0] || this.state.defaultBcg}>
          <Banner
            eyebrow={`${type} Collection`}
            title={name}
            subtitle={`$${price} per day • ${capacity} ${capacity > 1 ? 'Passengers' : 'Passenger'} • ${transmission || 'Automatic'}`}
          >
            <Link to="/cars" className="btn-secondary">
              <FaChevronLeft /> Back to Fleet
            </Link>
          </Banner>
        </StyledHero>

        <section className="single-car">
          <div className="single-car-layout">
            <div className="single-car-main">
              <div className="gallery-showcase">
                <div className="gallery-featured">
                  <img src={activeImage} alt={name} />
                </div>
                <div className="gallery-thumbs">
                  {images.map((item, index) => (
                    <button
                      type="button"
                      key={index}
                      className={`gallery-thumb ${this.state.activeImgIndex === index ? 'active' : ''}`}
                      onClick={() => this.setState({ activeImgIndex: index })}
                      aria-label={`View ${name} photo ${index + 1}`}
                    >
                      <img src={item} alt={`${name} view ${index + 1}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="specs-grid">
                <div className="spec-card">
                  <FaUsers className="spec-icon" />
                  <span>Capacity</span>
                  <strong>{capacity} {capacity > 1 ? 'Seats' : 'Seat'}</strong>
                </div>
                <div className="spec-card">
                  <FaCog className="spec-icon" />
                  <span>Transmission</span>
                  <strong>{transmission || 'Automatic'}</strong>
                </div>
                <div className="spec-card">
                  <FaGasPump className="spec-icon" />
                  <span>Powertrain</span>
                  <strong>{fuel || 'Premium'}</strong>
                </div>
                <div className="spec-card">
                  <FaPaw className="spec-icon" />
                  <span>Pet Policy</span>
                  <strong>{pets ? 'Pets Allowed' : 'No Pets'}</strong>
                </div>
                <div className="spec-card">
                  <FaSmoking className="spec-icon" />
                  <span>Cabin Policy</span>
                  <strong>{smoking ? 'Smoking Allowed' : 'Non-Smoking'}</strong>
                </div>
              </div>

              <article className="desc-card">
                <h3>Overview</h3>
                <p>{description}</p>
              </article>

              <article className="extras-card">
                <h3>Included Features &amp; Amenities</h3>
                <ul className="extras">
                  {extras.map((item, index) => (
                    <li key={index}>
                      <FaCheckCircle className="extra-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <aside className="booking-sidebar">
              <div className="booking-card">
                <div className="booking-header">
                  <div>
                    <span className="booking-label">Daily Rate</span>
                    <div className="booking-price">
                      ${price} <span>/ day</span>
                    </div>
                  </div>
                  <span className={`car-tier-badge static tier-${(type || 'basic').toLowerCase()}`}>
                    {type}
                  </span>
                </div>

                {this.state.reserved ? (
                  <div className="booking-success">
                    <FaCheckCircle className="success-icon" />
                    <h4>Reservation Request Sent</h4>
                    <p>
                      Thank you{this.state.customerName ? `, ${this.state.customerName}` : ''}! Our
                      concierge team will confirm availability for the <strong>{name}</strong> ({this.state.days}{' '}
                      {this.state.days === 1 ? 'day' : 'days'}) shortly.
                    </p>
                    <button
                      type="button"
                      className="btn-outline full-width"
                      onClick={() => this.setState({ reserved: false })}
                    >
                      Modify Request
                    </button>
                  </div>
                ) : (
                  <form className="booking-form" onSubmit={this.handleReservation}>
                    <div className="booking-field">
                      <label htmlFor="pickupDate">Preferred Pickup Date</label>
                      <input
                        id="pickupDate"
                        type="date"
                        required
                        value={this.state.pickupDate}
                        onChange={e => this.setState({ pickupDate: e.target.value })}
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="rentalDays">
                        Rental Duration: <strong>{this.state.days} {this.state.days === 1 ? 'day' : 'days'}</strong>
                      </label>
                      <input
                        id="rentalDays"
                        type="range"
                        min="1"
                        max="14"
                        value={this.state.days}
                        onChange={e => this.setState({ days: parseInt(e.target.value, 10) })}
                        className="form-range"
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="customerName">Full Name</label>
                      <input
                        id="customerName"
                        type="text"
                        placeholder="Alex Morgan"
                        required
                        value={this.state.customerName}
                        onChange={e => this.setState({ customerName: e.target.value })}
                      />
                    </div>

                    <div className="booking-field">
                      <label htmlFor="customerEmail">Email Address</label>
                      <input
                        id="customerEmail"
                        type="email"
                        placeholder="alex@example.com"
                        required
                        value={this.state.customerEmail}
                        onChange={e => this.setState({ customerEmail: e.target.value })}
                      />
                    </div>

                    <div className="booking-summary">
                      <div className="summary-row">
                        <span>${price} × {this.state.days} {this.state.days === 1 ? 'day' : 'days'}</span>
                        <span>${totalEstimate.toLocaleString()}</span>
                      </div>
                      <div className="summary-row">
                        <span>Concierge Inspection &amp; Prep</span>
                        <span className="complimentary">Complimentary</span>
                      </div>
                      <div className="summary-row total">
                        <span>Estimated Total</span>
                        <strong>${totalEstimate.toLocaleString()}</strong>
                      </div>
                    </div>

                    <button type="submit" className="btn-primary full-width">
                      Request Reservation
                    </button>

                    <p className="booking-assurance">
                      <FaShieldAlt /> No charge today. Free cancellation up to 24h before pickup.
                    </p>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </section>

        <Footer />
      </>
    );
  }
}
