import React, { useContext } from 'react';
import { FaCar } from 'react-icons/fa';
import Car from './Car';
import { CarContext } from '../context';

export default function CarsList({ cars }) {
  const { resetFilters } = useContext(CarContext);

  if (cars.length === 0) {
    return (
      <div className="empty-search">
        <FaCar className="empty-icon" />
        <h3>No Vehicles Match Your Criteria</h3>
        <p>Try widening your daily rate or adjusting cabin preferences to explore more of our fleet.</p>
        <button type="button" className="btn-primary" onClick={resetFilters}>
          Show All Vehicles
        </button>
      </div>
    );
  }

  return (
    <section className="carslist">
      <div className="carslist-center">
        {cars.map(item => (
          <Car key={item.id} car={item} />
        ))}
      </div>
    </section>
  );
}
