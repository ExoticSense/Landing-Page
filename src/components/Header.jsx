import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <h2>TinkerHub MEC</h2>
          </div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#activities">Activities</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Join Us</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;