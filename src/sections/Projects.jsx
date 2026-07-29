import React, { useState } from 'react';
import { LayoutGrid, FileText, Eye, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import styles from './Projects.module.css';
import { usePortfolio } from '../context/PortfolioContext';
import IconRenderer from '../components/IconRenderer';

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const { portfolioData } = usePortfolio();
  const projects = portfolioData.projects || [];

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
              <div key={project.id || index} className={`card ${styles.projectCard}`}>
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
                    {(project.tags || []).map((tag, idx) => (
                      <span key={idx} className={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    {(project.links || []).map((link, idx) => (
                      <a key={idx} href={link.url} target="_blank" rel="noreferrer" className={styles.btn}>
                        <IconRenderer iconName={link.iconName || 'FaGithub'} size={18} /> {link.label}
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
