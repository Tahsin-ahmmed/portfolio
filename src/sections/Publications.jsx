import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import styles from './Publications.module.css';
import { usePortfolio } from '../context/PortfolioContext';

const Publications = () => {
  const { portfolioData } = usePortfolio();
  const publications = portfolioData.publications || [];

  return (
    <section id="publications" className={styles.publicationsSection}>
      <div className="container">
        <div className="section-subtitle">- RESEARCH & ARTICLES</div>
        <h2 className="section-title">Publications</h2>

        <div className={styles.publicationsList}>
          {publications.map((pub, index) => (
            <div key={pub.id || index} className={`card ${styles.pubCard}`}>
              <div className={styles.content}>
                <span className={styles.badge}>{pub.badge}</span>
                <h3 className={styles.title}>{pub.title}</h3>
                <p className={styles.authors}>{pub.authors}</p>
                <div className={styles.venue}>
                  <BookOpen size={16} className={styles.iconBlue} /> {pub.venue}
                </div>
              </div>

              <div className={styles.action}>
                <a href={pub.link} target="_blank" rel="noreferrer" className={`btn btn-outline ${styles.btnRead}`}>
                  <ExternalLink size={16} /> Read Paper
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
