import { useState } from 'react';
import { LayoutGrid, FileText, Eye, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import styles from './Projects.module.css';

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      title: 'Advantage Shopping Test Suite',
      description: 'Performed manual and automated testing for the web application using Playwright with Python. Validated functionality, identified bugs, and ensured cross-browser compatibility.',
      image: '/assets/advantageShopping.png',
      tags: ['Playwright', 'Python', 'Manual Testing', 'Test Automation', 'Web Testing', 'Page Object Model', 'Cross-Browser Testing'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Tahsin-ahmmed/Advantage-Shopping-Autamation-Testing', icon: <FaGithub size={18} /> }
      ]
    },
    {
      title: 'Restful-booker API (API Testing)',
      description: 'Performed API testing on the Restful Booker API by automating authentication and booking CRUD workflows. Used dynamic variables with pre/post scripts, added assertions for response validation, and executed test collections with Newman to generate test reports.',
      image: '/assets/restfulBooker.png',
      tags: ['API Testing', 'Postman', 'Newman', 'JavaScript', 'Rest API', 'HTML Reporting', 'Test Automation'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Tahsin-ahmmed/Restful-booker-API-Testing', icon: <FaGithub size={18} /> }
      ]
    },
    {
      title: 'Restful-booker API (Performance Testing)',
      description: 'Performed API performance testing on the Restful Booker API using Apache JMeter, creating load test scenarios with assertions and pre/post-processors for dynamic data handling. Executed tests via CLI and generated HTML reports to analyze response time, throughput, and system performance.',
      image: '/assets/restfulBookerJmeter.png',
      tags: ['Performance Testing', 'Load Testing', 'Stress Testing', 'JMeter', 'CLI Execution', 'HTML Reporting'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Tahsin-ahmmed/Restful-booker-Performance-Testing', icon: <FaGithub size={18} /> }
      ]
    },
    {
      title: 'Frontend Manual Testing – LuxuryOps Web Application',
      description: 'Conducted end-to-end manual testing by validating UI/UX, and usability. Identified and documented bugs in a structured report, focusing on UI/UX, and user experience inconsistencies, while strengthening skills in manual testing, test case design, and defect reporting.',
      image: '/assets/luxuryOps.png',
      tags: ['Manual Testing', 'UI/UX Validation', 'Usability Testing', 'Bug Reporting', 'Test Case Design', 'Defect Documentation'],
      links: [
        { label: 'Bug Report', url: 'https://docs.google.com/spreadsheets/d/1dyLUo0DS9bVdmJ62zU1Qid8meOJzWOLNazZ2BkWDGSI/edit?gid=0#gid=0', icon: <LayoutGrid size={18} /> }
      ]
    },
    {
      title: 'Space Express Web Application (Manual Testing)',
      description: 'Performed end-to-end manual testing of the Space Express Web platform by validating core functional workflows and identifying defects. Analyzed business requirement documents and created a structured functional feature list to support requirement tracking, test planning, and quality assurance processes.',
      image: '/assets/spacex.png',
      tags: ['Manual Testing', 'Functional Testing', 'Requirement Analysis', 'Test Planning', 'Defect Identification', 'Test Documentation', 'Quality Assurance', 'Business Requirement Analysis'],
      links: [
        { label: 'Feature List', url: 'https://docs.google.com/spreadsheets/d/1wsWeIyDIkOx9sQ7PiI66m1VnBsYGa44di4nzL_WM6kI/edit?gid=0#gid=0', icon: <FileText size={18} /> },
        { label: 'Bug Report', url: 'https://docs.google.com/spreadsheets/d/1fZrJIhmDxsR4yothkNRI9Zbp3Z4v3yd1waQ7w07ACM0/edit?gid=0#gid=0', icon: <LayoutGrid size={18} /> }
      ]
    },
    {
      title: 'Quran Mobile App (Manual Testing)',
      description: 'Performed end-to-end functional testing of a mobile/web application by validating core features, identifying defects, and reporting bugs with clear reproduction steps. Ensured application quality through requirement-based test execution and defect tracking.',
      image: '/assets/quran.png',
      tags: ['Manual Testing', 'Functional Testing', 'Mobile Testing', 'Defect Reporting', 'Test Execution', 'Requirement Validation', 'Bug Tracking'],
      links: [
        { label: 'Bug Report', url: 'https://docs.google.com/spreadsheets/d/1CmqtBxq9iosd98xxxrkGMdd2nHyhhDl_OektOp4VIL0/edit?gid=0#gid=0', icon: <LayoutGrid size={18} /> }
      ]
    }
  ];

  return (
    <>
      <section id="projects" className={styles.projectsSection}>
        <div className="container">
          <div className={styles.header}>
            <div className="section-subtitle">- PORTFOLIO</div>
            <h2 className="section-title">Selected Projects</h2>
            <p className={styles.description}>
              Automation, API validation, and quality engineering work demonstrating real-world impact and structured test scenarios.
            </p>
          </div>

          <div className={styles.projectsGrid}>
            {projects.map((project, index) => (
              <div key={index} className={`card ${styles.projectCard}`}>
                <div
                  className={styles.imageContainer}
                  onClick={() => setSelectedImage(project.image)}
                >
                  <img src={project.image} alt={project.title} />
                  <div className={styles.imageOverlay}>
                    <Eye size={32} className={styles.overlayIcon} />
                  </div>
                </div>

                <div className={styles.content}>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>

                  <div className={styles.tags}>
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    {project.links.map((link, idx) => (
                      <a key={idx} href={link.url} className={styles.btn}>
                        {link.icon} {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className={styles.lightboxOverlay} onClick={() => setSelectedImage(null)}>
          <button className={styles.closeBtn} onClick={() => setSelectedImage(null)}>
            <X size={32} />
          </button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Project Full View" />
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
