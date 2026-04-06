import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm
          </motion.h2>
          <motion.h1 
            className="name"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            Nouran.
          </motion.h1>
          <motion.h3 
            className="title"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            Backend Developer specializing in .NET APIs and scalable systems
          </motion.h3>
          <motion.p 
            className="tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Bridging the gap between robust .NET backends and elegant frontend experiences. 
            I build modern, scalable web applications from end to end.
          </motion.p>

          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="#contact" className="btn-primary">
              Hire Me <FiArrowRight className="btn-icon" />
            </a>
            <a href="#projects" className="btn-secondary">
              View Projects
            </a>
          </motion.div>

          <motion.div 
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <a href="https://github.com/Nour3mad" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub size={24} /></a>
            <a href="www.linkedin.com/in/nouran-emad-b187952a2" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin size={24} /></a>
            <a href="nouran4656@gmail.com" aria-label="Email"><FiMail size={24} /></a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="blob-shape glass">
            {/* Image Placeholder */}
            <div className="avatar-placeholder">
              <span>N</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
