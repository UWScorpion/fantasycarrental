import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaCog, FaArrowRight } from 'react-icons/fa';
import defaultImg from '../images/car-1.jpeg';
import PropTypes from 'prop-types';

export default function Car({ car }) {
  const { name, slug, images, price, type, capacity, transmission } = car;

  return (
    <article className="car">
      <Link to={`/cars/${slug}`} className="car-card-link">
        <div className="img-container">
          <img src={images[0] || defaultImg} alt={name} loading="lazy" />
          <span className={`car-tier-badge tier-${(type || 'basic').toLowerCase()}`}>
            {type}
          </span>
          <div className="price-top">
            <h6>${price}</h6>
            <p>per day</p>
          </div>
          <span className="car-overlay-cta">
            Inspect Vehicle <FaArrowRight />
          </span>
        </div>
        <div className="car-body">
          <div className="car-header-row">
            <h5 className="car-info">{name}</h5>
          </div>
          <div className="car-meta">
            <span>
              <FaUsers /> {capacity} Seats
            </span>
            <span>
              <FaCog /> {transmission || 'Automatic'}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

Car.propTypes = {
  car: PropTypes.shape({
    name: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    price: PropTypes.number.isRequired
  }).isRequired
};
