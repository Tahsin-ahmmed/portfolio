import { Wrench, Bot, Code2 } from 'lucide-react';
import styles from './Skills.module.css';

const Skills = () => {
  const categories = [
    {
      title: 'Testing Types',
      icon: <Wrench size={20} className={styles.iconBlue} />,
      skills: [
        'Manual Testing', 'Automation Testing', 'API Testing',
        'Performance Testing', 'Security Testing', 'Regression Testing',
        'Smoke Testing', 'Sanity Testing', 'Exploratory Testing'
      ]
    },
    {
      title: 'Automation & Tools',
      icon: <Bot size={20} className={styles.iconBlue} />,
      skills: [
        'Playwright', 'Selenium WebDriver', 'Postman',
        'Apache JMeter', 'Jira', 'Newman'
      ]
    },
    {
      title: 'Tech Stack',
      icon: <Code2 size={20} className={styles.iconBlue} />,
      skills: [
        'Python', 'Java', 'C/C++', 'MySQL',
        'Git & GitHub', 'CI/CD (Basic)'
      ]
    }
  ];

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        <div className="section-subtitle">- EXPERTISE</div>
        <h2 className="section-title">Technical Expertise</h2>
        
        <div className={styles.skillsGrid}>
          {categories.map((category, index) => (
            <div key={index} className="card">
              <h3 className={styles.categoryTitle}>
                {category.icon} {category.title}
              </h3>
              <div className={styles.tagsContainer}>
                {category.skills.map((skill, idx) => (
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
