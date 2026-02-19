import React from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faChartSimple, faArrowRightToBracket, faAnglesUp } from "@fortawesome/free-solid-svg-icons";
import logo from '../assets/logo.png';
import './Navbar.css';
const Navbar = () => {
  return (
    <div className='navbar'>
      <NavLink className="nav-logo" to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><img className="logo" src={logo} alt="Eventify" loading="lazy" /></NavLink>
      <div className='nav-container'>
        <div className="nav-links">
          <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} ><FontAwesomeIcon className='nav-icon' icon={faCalendar} /> Events</NavLink>
          <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><FontAwesomeIcon className='nav-icon' icon={faChartSimple} /> Dashboard</NavLink>
        </div>
        <div className="nav-user">
          <NavLink className="button-get" to="/letitwe-about#contact" ><FontAwesomeIcon className='nav-icon' icon={faAnglesUp} /> Sign Up</NavLink>
          <NavLink className="button-user" to="/letitwe-about#contact" ><FontAwesomeIcon className='nav-icon' icon={faArrowRightToBracket} /> Sign In</NavLink>
        </div>
      </div>
    </div>
  );
};
export default Navbar;