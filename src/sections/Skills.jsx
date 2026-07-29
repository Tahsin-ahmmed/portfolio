import React from 'react';
import styles from './Skills.module.css';
import { usePortfolio } from '../context/PortfolioContext';
import IconRenderer from '../components/IconRenderer';

const Skills = () => {
  const { portfolioData } = usePortfolio();
  const categories = portfolioData.skills || [];

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        <div className="section-subtitle">- EXPERTISE</div>
        <h2 className="section-title">Technical Expertise</h2>
        
        <div className={styles.skillsGrid}>
          {categories.map((category, index) => (
            <div key={category.id || index} className="card">
              <h3 className={styles.categoryTitle}>
                <IconRenderer iconName={category.iconName} size={20} className={styles.iconBlue} />{' '}
                {category.title}
              </h3>
              <div className={styles.tagsContainer}>
                {(category.skills || []).map((skill, idx) => (
                  <span key={idx} className="tag">
                    <span className="tag-dot"></span> {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
