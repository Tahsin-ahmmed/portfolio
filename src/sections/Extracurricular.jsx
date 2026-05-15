import { Check, HeartHandshake } from 'lucide-react';
import styles from './Extracurricular.module.css';

const Extracurricular = () => {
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
              <div className={`card ${styles.roleCard}`}>
                <div className={styles.cardHeader}>
                  <h4 className={styles.roleTitle}>IEEE Student Leadership</h4>
                  <span className={styles.dateBadge}>Mar 2024 - May 2025</span>
                </div>
                <div className={styles.roleSubtitle}>
                  Chair, IEEE CS SBC & Vice Chair (Technical), IEEE SBC GUB
                </div>
                <ul className={styles.list}>
                  <li>Organized and led 26+ technical workshops on AI, ML, and IoT.</li>
                  <li>Led the chapter to win the Best Computer Society Student Branch Chapter award in Bangladesh.</li>
                  <li>Assisted in coordinating and executing 20 additional events.</li>
                </ul>
              </div>

              <div className={`card ${styles.roleCard}`}>
                <div className={styles.cardHeader}>
                  <h4 className={styles.roleTitle}>Student Mentorship</h4>
                  <span className={styles.dateBadge}>Jan 2023 - Jun 2025</span>
                </div>
                <div className={styles.roleSubtitle}>
                  Mentor & Advisor, Dept of CSE, GUB
                </div>
                <ul className={styles.list}>
                  <li>Mentored 300+ students, fostering a collaborative learning environment.</li>
                  <li>Guided new mentors and supported departmental mentorship activities.</li>
                </ul>
              </div>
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
                <li>
                  <Check size={16} className={styles.iconBlue} />
                  <span>Lead Volunteer in CSE Carnival 2024.</span>
                </li>
                <li>
                  <Check size={16} className={styles.iconBlue} />
                  <span>Volunteer at the 6th International Conference on Sustainable Technologies for Industry 5.0 (STI 2024).</span>
                </li>
                <li>
                  <Check size={16} className={styles.iconBlue} />
                  <span>Volunteer in IEEE inauguration ceremony.</span>
                </li>
                <li>
                  <Check size={16} className={styles.iconBlue} />
                  <span>Volunteer at the CSE Department annual picnic.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Extracurricular;
