import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'HireUp',
      description: 'description: A full-featured job platform with application tracking, CV classification, and personalized job recommendations based on user preferences',
      techStack: ['.NET", "SQL Server", "Flutter", "REST APIs'],
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'EduTrack API',
      description: 'RESTful API service for an educational institution management system. Integrated secure authentication and optimized SQL server queries to decrease data retrieval times.',
      techStack: ['C#', 'ASP.NET', 'Entity Framework'],
      github: '#',
      live: '',
      featured: false
    },
    {
      title: 'Portfolio V1',
      description: 'My previous personal portfolio website built with plain HTML, CSS, and vanilla JS to showcase early web development projects focusing on responsive design.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      featured: false
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Some Things I've Built
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              className={`project-card glass ${project.featured ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="project-header">
                <FiFolder className="folder-icon" />
                <div className="project-links">
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer"><FiGithub /></a>}
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer"><FiExternalLink /></a>}
                </div>
              </div>
              
              <div className="project-body">
                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>

              <div className="project-footer">
                <ul className="project-tech">
                  {project.techStack.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
