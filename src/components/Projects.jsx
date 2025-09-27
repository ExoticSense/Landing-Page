import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'MEC Connect',
      description: 'A comprehensive platform connecting MEC students, alumni, and faculty. Features include networking, mentorship matching, job board, and event management built by TinkerHub MEC members.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      link: '#'
    },
    {
      title: 'Campus Navigator',
      description: 'Smart campus navigation app helping new students and visitors navigate MEC campus efficiently. Includes interactive maps, event locations, and real-time updates.',
      tech: ['React Native', 'Firebase', 'Google Maps API', 'PWA'],
      link: '#'
    },
    {
      title: 'EcoTracker MEC',
      description: 'Sustainability tracking application promoting eco-friendly practices on campus. Built during our Green Tech Hackathon with features for carbon footprint monitoring.',
      tech: ['Vue.js', 'Python Flask', 'PostgreSQL', 'Chart.js'],
      link: '#'
    },
    {
      title: 'Study Buddy Platform',
      description: 'Collaborative learning platform connecting students across departments for study groups, resource sharing, and peer tutoring. Winner of TinkerHub Build Challenge 2023.',
      tech: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: 'MEC Event Hub',
      description: 'Centralized event management system for all college activities. Features real-time updates, RSVP tracking, and integration with college social media channels.',
      tech: ['Next.js', 'Prisma', 'PostgreSQL', 'WebSocket'],
      link: '#'
    },
    {
      title: 'Open Source Contributions',
      description: 'Our community has contributed to 50+ open source projects including popular frameworks, developer tools, and educational resources, making a global impact.',
      tech: ['Various Technologies', 'GitHub', 'Community Driven', 'Global Impact'],
      link: 'https://github.com/tinkerhub-mec'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Community Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="project-link">View Project</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;