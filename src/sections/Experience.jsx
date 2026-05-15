import { Calendar } from 'lucide-react';
import styles from './Experience.module.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Jr. SQA Engineer',
      company: 'Join Venture AI',
      date: 'July 2025 - Present',
      description: 'Executed manual and automated test suites for multiple web and mobile applications using Playwright and Selenium. Performed API testing using Postman and conducted performance testing with JMeter to validate system stability. Collaborated closely with developers during Agile sprints.',
      tags: ['Manual Testing', 'Automation Testing', 'API Testing', 'Performance Testing', 'Postman', 'JMeter', 'Agile', 'Test Execution', 'Requirement Validation', 'Bug Tracking', 'Collaboration', 'SDLC/STLC', 'Team Work']
    },
    {
      role: 'SQA Intern',
      company: 'QA Harbor Limited',
      date: 'Mar 2025 - Jun 2025',
      description: 'Contributed to QA processes by testing web and mobile applications using SDLC and STLC methodologies. Supported automation setup with Selenium to expand test coverage. Participated in security testing activities to ensure application safety.',
      tags: ['Manual Testing', 'Automation Testing', 'Mobile Testing', 'Security Testing', 'Playwright', 'Selenium WebDriver', 'Test Execution', 'SDLC/STLC']
    }
  ];

  return (
    <section id="experience" className={styles.experienceSection}>
      <div className="container">
        <div className="section-subtitle">- CAREER</div>
        <h2 className="section-title">Work Experience</h2>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <div key={index} className={`card ${styles.experienceCard}`}>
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
                  {exp.tags.map((tag, idx) => (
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
