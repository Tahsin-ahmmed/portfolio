import React from 'react';
import styles from './Certifications.module.css';
import { usePortfolio } from '../context/PortfolioContext';
import IconRenderer from '../components/IconRenderer';

const Certifications = () => {
  const { portfolioData } = usePortfolio();
  const certifications = portfolioData.certs || [];

  return (
    <section id="certs" className={styles.certsSection}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-subtitle">- ACHIEVEMENTS</div>
          <h2 className="section-title">Certifications & Awards</h2>
        </div>

        <div className={styles.certsGrid}>
          {certifications.map((cert, index) => (
            <div key={cert.id || index} className={`card ${styles.certCard}`}>
              <div className={styles.iconContainer}>
                <IconRenderer iconName={cert.iconName || 'Medal'} size={40} className={styles.iconBlue} />
              </div>
              <h3 className={styles.title}>{cert.title}</h3>
              <p className={styles.description}>{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
