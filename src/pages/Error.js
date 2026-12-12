import React from 'react';
import Hero from '../components/Hero';
import Banner from '../components/Banner';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Error = () => {
  return (
    <>
      <Hero>
        <Banner
          eyebrow="Error 404"
          title="Page Not Found"
          subtitle="The route you requested isn't on our map. Let's get you back to the showroom."
        >
          <Link to="/" className="btn-primary">
            Return Home
          </Link>
        </Banner>
      </Hero>
      <Footer />
    </>
  );
};

export default Error;
