import { motion } from 'framer-motion';
import { 
  FiGlobe, FiMonitor, FiTerminal, FiCode, 
  FiServer, FiDatabase, FiGitBranch, FiGithub, FiLayers
} from 'react-icons/fi';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'HTML5', icon: <FiGlobe className="skill-icon" color="#E34F26" /> },
    { name: 'CSS3', icon: <FiMonitor className="skill-icon" color="#1572B6" /> },
    { name: 'JavaScript', icon: <FiTerminal className="skill-icon" color="#F7DF1E" /> },
    { name: 'C#', icon: <FiCode className="skill-icon" color="#239120" /> },
    { name: '.NET', icon: <FiServer className="skill-icon" color="#512BD4" /> },
    { name: 'ASP.NET Core', icon: <FiServer className="skill-icon" color="#512BD4" /> },
    { name: 'Entity Framework', icon: <FiDatabase className="skill-icon" color="#512BD4" /> },
    { name: 'SQL Server', icon: <FiDatabase className="skill-icon" color="#CC2927" /> },
    { name: 'REST APIs', icon: <FiLayers className="skill-icon" color="#0096D6" /> },
    { name: 'Git', icon: <FiGitBranch className="skill-icon" color="#F05032" /> },
    { name: 'GitHub', icon: <FiGithub className="skill-icon" color="var(--text-color)" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          My Arsenal
        </motion.h2>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index} 
              className="skill-card glass"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.05 }}
            >
              {skill.icon}
              <p>{skill.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
