import React from 'react';

const Events = () => {
  const events = [
    {
      title: 'TinkerHub MEC Build Day',
      type: 'Weekly Workshop Series',
      period: 'Every Saturday',
      description: 'Weekly hands-on sessions where students collaborate on projects, learn new technologies, and share knowledge. Perfect for beginners and experienced developers alike to build together and grow their skills.'
    },
    {
      title: 'Innovation Challenge 2024',
      type: 'Annual Hackathon',
      period: 'March 2024',
      description: 'Our flagship 48-hour hackathon bringing together the brightest minds from MEC and beyond. Solve real-world problems, win exciting prizes, and get mentored by industry experts and successful entrepreneurs.'
    },
    {
      title: 'Tech Talk Fridays',
      type: 'Knowledge Sharing Series',
      period: 'Every Friday 6 PM',
      description: 'Weekly sessions featuring alumni, industry professionals, and student innovators sharing insights about emerging technologies, career paths, startup journeys, and the future of tech.'
    },
    {
      title: 'Open Source October',
      type: 'Community Contribution Drive',
      period: 'October 2024',
      description: 'Month-long initiative to introduce students to open source development. Get mentored, make your first contributions, and become part of the global developer community.'
    },
    {
      title: 'MEC DevFest',
      type: 'Annual Technology Festival',
      period: 'December 2024',
      description: 'The biggest tech fest at MEC featuring competitions, workshops, exhibitions, and networking opportunities. Showcase your projects, learn from experts, and celebrate innovation.'
    }
  ];

  return (
    <section id="events" className="experience">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="experience-timeline">
          {events.map((event, index) => (
            <div key={index} className="experience-item">
              <div className="experience-content">
                <h3 className="job-title">{event.title}</h3>
                <h4 className="company">{event.type}</h4>
                <span className="period">{event.period}</span>
                <p className="description">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;