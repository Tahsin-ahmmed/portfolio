import { GraduationCap, Users, Star, Trophy } from 'lucide-react';
import styles from './Education.module.css';

const Education = () => {
  const educationData = [
    {
      degree: 'B.Sc. in Computer Science and Engineering',
      institute: 'Green University of Bangladesh',
      date: '2021 - 2025',
      icon: <GraduationCap size={24} className={styles.iconBlue} />,
      highlights: [
        { text: 'CGPA: 3.84 / 4.00', icon: <Star size={14} />, isGreen: true },
        { text: 'Consistent High Performance', icon: <Trophy size={14} className={styles.iconBlue} />, isGreen: false }
      ]
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institute: 'Moulovi Abdul Hye Memorial School & College',
      date: '2019',
      icon: <Users size={24} className={styles.iconBlue} />,
      highlights: [
        { text: 'GPA: 4.87 / 5.00', icon: <Star size={14} />, isGreen: true }
      ]
    }
  ];

  return (
    <section id="education" className={styles.educationSection}>
      <div className="container">
        <div className="section-subtitle">- ACADEMIC</div>
        <h2 className="section-title">Education</h2>

        <div className={styles.eduGrid}>
          {educationData.map((edu, index) => (
            <div key={index} className={`card ${styles.eduCard}`}>
              <div className={styles.cardHeader}>
                <span className={styles.dateBadge}>{edu.date}</span>
                <div className={styles.iconContainer}>{edu.icon}</div>
              </div>
              
              <h3 className={styles.degree}>{edu.degree}</h3>
              <p className={styles.institute}>{edu.institute}</p>
              
              <div className={styles.highlights}>
                {edu.highlights.map((highlight, idx) => (
                  <span key={idx} className={`${styles.highlightBadge} ${highlight.isGreen ? styles.greenText : ''}`}>
                    {highlight.icon} {highlight.text}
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
