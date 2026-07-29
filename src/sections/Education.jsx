import React from 'react';
import styles from './Education.module.css';
import { usePortfolio } from '../context/PortfolioContext';
import IconRenderer from '../components/IconRenderer';

const Education = () => {
  const { portfolioData } = usePortfolio();
  const educationData = portfolioData.education || [];

  return (
    <section id="education" className={styles.educationSection}>
      <div className="container">
        <div className="section-subtitle">- ACADEMIC</div>
        <h2 className="section-title">Education</h2>

        <div className={styles.eduGrid}>
          {educationData.map((edu, index) => (
            <div key={edu.id || index} className={`card ${styles.eduCard}`}>
              <div className={styles.cardHeader}>
                <span className={styles.dateBadge}>{edu.date}</span>
                <div className={styles.iconContainer}>
                  <IconRenderer iconName={edu.iconName || 'GraduationCap'} size={24} className={styles.iconBlue} />
                </div>
              </div>
              
              <h3 className={styles.degree}>{edu.degree}</h3>
              <p className={styles.institute}>{edu.institute}</p>
              
              <div className={styles.highlights}>
                {(edu.highlights || []).map((highlight, idx) => (
                  <span key={idx} className={`${styles.highlightBadge} ${highlight.isGreen ? styles.greenText : ''}`}>
                    <IconRenderer iconName={highlight.iconName || 'Star'} size={14} className={highlight.isGreen ? '' : styles.iconBlue} />{' '}
                    {highlight.text}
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

export default Education;
