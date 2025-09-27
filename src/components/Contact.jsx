import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Join TinkerHub MEC</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Ready to Start Tinkering?</h3>
            <p>
              Join our vibrant community of makers, learners, and innovators at 
              Model Engineering College. Whether you're a beginner or experienced developer, 
              designer, or just curious about technology, we welcome you to be part of our journey!
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <strong>Email:</strong> tinkerhub@mec.ac.in
              </div>
              <div className="contact-item">
                <strong>Discord:</strong> discord.gg/tinkerhub-mec
              </div>
              <div className="contact-item">
                <strong>Instagram:</strong> @tinkerhub_mec
              </div>
              <div className="contact-item">
                <strong>GitHub:</strong> github.com/tinkerhub-mec
              </div>
              <div className="contact-item">
                <strong>LinkedIn:</strong> TinkerHub MEC Chapter
              </div>
              <div className="contact-item">
                <strong>Location:</strong> Model Engineering College, Thrikkakara
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Your Department & Year" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Tell us about your interests and what you'd like to learn or contribute!" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Join Our Community</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;