import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Frontend Developer',
      company: 'Tech Solutions Inc.',
      period: '2022 - Present',
      description: 'Led development of responsive web applications using React and TypeScript. Collaborated with cross-functional teams to deliver high-quality products on time.'
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Agency Co.',
      period: '2021 - 2022',
      description: 'Developed and maintained client websites using modern web technologies. Implemented RESTful APIs and optimized database performance.'
    },
    {
      title: 'Junior Developer',
      company: 'StartUp Ventures',
      period: '2020 - 2021',
      description: 'Built user interfaces with React and contributed to backend development. Gained experience in agile development methodologies.'
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-content">
                <h3 className="job-title">{exp.title}</h3>
                <h4 className="company">{exp.company}</h4>
                <span className="period">{exp.period}</span>
                <p className="description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;