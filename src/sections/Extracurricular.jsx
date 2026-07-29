import React from 'react';
import { Check, HeartHandshake } from 'lucide-react';
import styles from './Extracurricular.module.css';
import { usePortfolio } from '../context/PortfolioContext';

const Extracurricular = () => {
  const { portfolioData } = usePortfolio();
  const extra = portfolioData.extracurricular || { leadershipRoles: [], volunteeringExperience: [] };
  const roles = extra.leadershipRoles || [];
  const volunteering = extra.volunteeringExperience || [];

  return (
    <section id="extracurricular" className={styles.extraSection}>
      <div className="container">
        <div className="section-subtitle">- LEADERSHIP & COMMUNITY</div>
        <h2 className="section-title">Extracurricular & Volunteering</h2>

        <div className={styles.grid}>
          {/* Leadership Roles */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Leadership Roles</h3>
            
            <div className={styles.cardsList}>
              {roles.map((role, index) => (
                <div key={role.id || index} className={`card ${styles.roleCard}`}>
                  <div className={styles.cardHeader}>
                    <h4 className={styles.roleTitle}>{role.title}</h4>
                    <span className={styles.dateBadge}>{role.date}</span>
                  </div>
                  <div className={styles.roleSubtitle}>
                    {role.subtitle}
                  </div>
                  <ul className={styles.list}>
                    {(role.points || []).map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering Experience */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Volunteering Experience</h3>
            
            <div className={`card ${styles.volunteerCard}`}>
              <div className={styles.volunteerHeader}>
                <HeartHandshake size={24} className={styles.iconBlue} />
                <h4 className={styles.volunteerTitle}>Community Service</h4>
              </div>
              
              <ul className={styles.checkList}>
                {volunteering.map((item, index) => (
                  <li key={index}>
                    <Check size={16} className={styles.iconBlue} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Extracurricular;
