import React, { useContext } from 'react';
import { FaRedo } from 'react-icons/fa';
import { CarContext } from '../context';
import Title from './Title';

const getUnique = (items, value) => {
  return [...new Set(items.map(item => item[value]))];
};

export default function CarsFilter({ cars }) {
  const context = useContext(CarContext);
  const {
    handleChange,
    setFilterType,
    resetFilters,
    sortedCars,
    type,
    capacity,
    price,
    minPrice,
    maxPrice,
    smoking,
    pets
  } = context;

  const uniqueTypes = ['all', ...getUnique(cars, 'type')];
  const capacities = getUnique(cars, 'capacity').sort((a, b) => a - b);

  const hasActiveFilters =
    type !== 'all' ||
    parseInt(capacity, 10) > 0 ||
    parseInt(price, 10) < maxPrice ||
    smoking ||
    pets;

  return (
    <section className="filter-container">
      <Title
        eyebrow="Browse & Filter"
        title="Find Your Ideal Vehicle"
        subtitle="Filter by tier, seating capacity, daily rate, and cabin preferences."
      />

      <div className="filter-panel">
        <div className="filter-pills">
          {uniqueTypes.map(item => (
            <button
              key={item}
              type="button"
              onClick={() => setFilterType(item)}
              className={`filter-pill ${type === item ? 'active' : ''}`}
            >
              {item === 'all' ? 'All Tiers' : item}
            </button>
          ))}
        </div>

        <form className="filter-form" onSubmit={e => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="type">Vehicle Tier</label>
            <select
              name="type"
              id="type"
              value={type}
              className="form-control"
              onChange={handleChange}
            >
              {uniqueTypes.map((item, index) => (
                <option value={item} key={index}>
                  {item === 'all' ? 'All Tiers' : item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="capacity">Min Passengers</label>
            <select
              name="capacity"
              id="capacity"
              value={capacity}
              className="form-control"
              onChange={handleChange}
            >
              <option value={0}>Any Capacity</option>
              {capacities.map((item, index) => (
                <option key={index} value={item}>
                  {item}+ Passengers
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="price">
              Max Daily Rate: <span className="price-highlight">${price}/day</span>
            </label>
            <input
              type="range"
              name="price"
              min={minPrice}
              max={maxPrice}
              id="price"
              value={price}
              onChange={handleChange}
              className="form-range"
            />
            <div className="range-bounds">
              <span>${minPrice}</span>
              <span>${maxPrice}</span>
            </div>
          </div>

          <div className="form-group">
            <label>Cabin Preferences</label>
            <div className="extras-toggles">
              <label htmlFor="pets" className={`toggle-chip ${pets ? 'checked' : ''}`}>
                <input
                  type="checkbox"
                  name="pets"
                  id="pets"
                  checked={pets}
                  onChange={handleChange}
                />
                <span>Pet-Friendly</span>
              </label>
              <label htmlFor="smoking" className={`toggle-chip ${smoking ? 'checked' : ''}`}>
                <input
                  type="checkbox"
                  name="smoking"
                  id="smoking"
                  checked={smoking}
                  onChange={handleChange}
                />
                <span>Smoking Allowed</span>
              </label>
            </div>
          </div>
        </form>

        <div className="filter-footer">
          <p className="results-count">
            Showing <strong>{sortedCars.length}</strong> of <strong>{cars.length}</strong> vehicles
          </p>
          {hasActiveFilters && (
            <button type="button" className="btn-reset" onClick={resetFilters}>
              <FaRedo /> Reset Filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
