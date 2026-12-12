import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { CarContext } from '../context';
import Loading from './Loading';
import Car from './Car';
import Title from './Title';

export default class FeaturedCars extends Component {
  static contextType = CarContext;

  render() {
    let { loading, featuredCars: cars } = this.context;
    const carCards = cars.map(car => <Car key={car.id} car={car} />);

    return (
      <section className="featured-cars">
        <Title
          eyebrow="Curated Selection"
          title="Monthly Featured Fleet"
          subtitle="Hand-picked models showcasing the pinnacle of comfort, design, and exhilarating performance."
        />
        <div className="featured-cars-center">
          {loading ? <Loading /> : carCards}
        </div>
        <div className="section-cta">
          <Link to="/cars" className="btn-outline">
            Explore All 13 Vehicles <FaArrowRight />
          </Link>
        </div>
      </section>
    );
  }
}
