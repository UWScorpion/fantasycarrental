import React, { Component } from 'react';
import logo from '../images/logo.png';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';

export default class Navbar extends Component {
  state = {
    isOpen: false
  };

  handleToggle = () => {
    this.setState(prev => ({ isOpen: !prev.isOpen }));
  };

  closeMenu = () => {
    this.setState({ isOpen: false });
  };

  render() {
    const { isOpen } = this.state;
    return (
      <nav className="navbar">
        <div className="nav-center">
          <div className="nav-header">
            <Link to="/" className="nav-brand" onClick={this.closeMenu}>
              <img src={logo} alt="Fantasy Car Rental" className="nav-logo" />
            </Link>
            <button
              type="button"
              className="nav-btn"
              onClick={this.handleToggle}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? (
                <FaTimes className="nav-icon" />
              ) : (
                <FaBars className="nav-icon" />
              )}
            </button>
          </div>

          <ul className={isOpen ? 'nav-links show-nav' : 'nav-links'}>
            <li>
              <NavLink exact to="/" activeClassName="active-link" onClick={this.closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/cars" activeClassName="active-link" onClick={this.closeMenu}>
                Fleet
              </NavLink>
            </li>
            <li>
              <NavLink to="/testimonials" activeClassName="active-link" onClick={this.closeMenu}>
                Testimonials
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" activeClassName="active-link" onClick={this.closeMenu}>
                Contact
              </NavLink>
            </li>
            <li className="nav-cta-item">
              <Link to="/cars" className="btn-primary nav-cta" onClick={this.closeMenu}>
                Reserve Now
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    );
  }
}
