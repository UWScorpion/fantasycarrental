import React from 'react';
import Hero from '../components/Hero';
import Banner from '../components/Banner';
import Footer from '../components/Footer';
import CarsContainer from '../components/CarsContainer';

const Cars = () => {
  return (
    <>
      <Hero hero="carsHero">
        <Banner
          eyebrow="Our Collection"
          title="The Fantasy Fleet"
          subtitle="From agile executive sedans to head-turning exotic supercars—inspect every model and reserve effortlessly."
        />
      </Hero>
      <CarsContainer />
      <Footer />
    </>
  );
};

export default Cars;
