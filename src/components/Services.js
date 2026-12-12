import React, { Component } from 'react';
import { FaPhoneAlt, FaAward, FaShieldAlt, FaKey } from 'react-icons/fa';
import Title from './Title';

export default class Services extends Component {
  state = {
    services: [
      {
        icon: <FaPhoneAlt />,
        title: '24/7 Roadside Concierge',
        info: 'Complimentary round-the-clock roadside assistance and live specialist support wherever your journey takes you.'
      },
      {
        icon: <FaAward />,
        title: 'Quality Guarantee',
        info: 'Every vehicle undergoes a 60-point mechanical and detailing inspection before handoff for showroom-fresh condition.'
      },
      {
        icon: <FaShieldAlt />,
        title: 'Tailored Insurance',
        info: 'Transparent, comprehensive coverage packages crafted for complete peace of mind on every city or coastal drive.'
      },
      {
        icon: <FaKey />,
        title: 'Hassle-Free Delivery',
        info: 'Seamless curbside airport drop-off, hotel delivery, and effortless express returns designed around your schedule.'
      }
    ]
  };

  render() {
    return (
      <section className="services">
        <Title
          eyebrow="The Fantasy Standard"
          title="White-Glove Services"
          subtitle="From doorstep delivery to 24/7 concierge care, every detail is engineered for effortless travel."
        />
        <div className="services-center">
          {this.state.services.map((item, index) => (
            <article key={index} className="service">
              <div className="service-icon-wrap">{item.icon}</div>
              <h6>{item.title}</h6>
              <p>{item.info}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }
}
