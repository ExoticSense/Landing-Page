import React from 'react';

const Activities = () => {
  const activities = [
    {
      title: 'Workshops & Learning Sessions',
      items: [
        'Web Development Bootcamps',
        'Mobile App Development',
        'Machine Learning & AI',
        'UI/UX Design Workshops',
        'Cloud Computing & DevOps',
        'Blockchain & Web3'
      ]
    },
    {
      title: 'Community Building',
      items: [
        'Peer Learning Groups',
        'Mentorship Programs',
        'Study Circles',
        'Tech Talk Series',
        'Industry Expert Sessions',
        'Alumni Meetups'
      ]
    },
    {
      title: 'Innovation & Projects',
      items: [
        'Hackathons & Buildathons',
        'Open Source Contributions',
        'Student Startup Support',
        'Research Collaborations',
        'Community Projects',
        'Social Impact Initiatives'
      ]
    },
    {
      title: 'Skill Development',
      items: [
        'Coding Challenges',
        'Technical Interviews Prep',
        'Portfolio Building',
        'Resume & LinkedIn Optimization',
        'Soft Skills Development',
        'Industry Certification Support'
      ]
    }
  ];

  return (
    <section id="activities" className="skills">
      <div className="container">
        <h2 className="section-title">What We Do</h2>
        <div className="skills-grid">
          {activities.map((activity, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{activity.title}</h3>
              <ul className="skill-list">
                {activity.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="skill-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;