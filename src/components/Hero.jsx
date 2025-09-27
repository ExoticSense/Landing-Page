import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">TinkerHub MEC</h1>
          <p className="hero-subtitle">
            Learn • Build • Share
          </p>
          <p className="hero-description">
            Join the most vibrant tech community at Model Engineering College. 
            Where innovation meets collaboration, and ideas come to life through code, creativity, and community.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Join Our Community</a>
            <a href="#about" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;