import React from 'react';
import Navbar from './Navbar';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faArrowRightToBracket, faAnglesUp } from "@fortawesome/free-solid-svg-icons";
import './EventPage.css';
const EventPage = () => {
  return (
    <div className='event-page'>
      <Navbar />
      <div className='left'></div>
      <div className='right'>
        <div className='event-nav'>
        <div className="event-nav-user">
          <NavLink className="event-button-get" to="/letitwe-about#contact" ><FontAwesomeIcon className='event-nav-icon' icon={faAnglesUp} /> Sign Up</NavLink>
          <NavLink className="event-button-user" to="/letitwe-about#contact" ><FontAwesomeIcon className='event-nav-icon' icon={faArrowRightToBracket} /> Sign In</NavLink>
        </div>
      </div>
        <div className='event-box'>
          <h2>Event Details</h2>
          <p>Details about the selected event.</p>
        </div>
      </div>
    </div>
  );
};
export default EventPage;