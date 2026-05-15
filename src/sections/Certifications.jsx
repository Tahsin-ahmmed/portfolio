import { Medal, Award, Star } from 'lucide-react';
import styles from './Certifications.module.css';

const Certifications = () => {
  const certifications = [
    {
      title: "VC's Certificate",
      description: "Awarded for earning a GPA of 3.90~4.00 in Spring '23 & Spring '25 trimesters.",
      icon: <Medal size={40} className={styles.iconBlue} />
    },
    {
      title: "Dean's Certificate",
      description: "Awarded for earning a GPA of 3.80~3.89 across five different academic trimesters.",
      icon: <Award size={40} className={styles.iconBlue} />
    },
    {
      title: "Best Volunteer Award",
      description: "Recognized as the Best Computer Society Student Volunteer in Bangladesh (2024).",
      icon: <Star size={40} className={styles.iconBlue} />
    }
  ];

  return (
    <section id="certs" className={styles.certsSection}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-subtitle">- ACHIEVEMENTS</div>
          <h2 className="section-title">Certifications & Awards</h2>
        </div>

        <div className={styles.certsGrid}>
          {certifications.map((cert, index) => (
            <div key={index} className={`card ${styles.certCard}`}>
              <div className={styles.iconContainer}>
                {cert.icon}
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
