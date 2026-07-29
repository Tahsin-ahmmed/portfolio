import React from 'react';
import { Calendar } from 'lucide-react';
import styles from './Experience.module.css';
import { usePortfolio } from '../context/PortfolioContext';

const Experience = () => {
  const { portfolioData } = usePortfolio();
  const experiences = portfolioData.experience || [];

  return (
    <section id="experience" className={styles.experienceSection}>
      <div className="container">
        <div className="section-subtitle">- CAREER</div>
        <h2 className="section-title">Work Experience</h2>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={exp.id || index} className={`card ${styles.experienceCard}`}>
              <div className={styles.leftCol}>
                <div className={styles.date}>
                  <Calendar size={16} className={styles.iconBlue} /> {exp.date}
                </div>
                <h4 className={styles.company}>{exp.company}</h4>
              </div>
              
              <div className={styles.rightCol}>
                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.description}>{exp.description}</p>
                <div className={styles.tags}>
                  {(exp.tags || []).map((tag, idx) => (
                    <span key={idx} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
