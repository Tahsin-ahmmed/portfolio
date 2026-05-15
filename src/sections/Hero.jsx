import { Send, FolderOpen, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>🛡️</span>
            <span>SOFTWARE QUALITY ASSURANCE ENGINEER</span>
          </div>
          
          <h1 className={styles.title}>
            Tahsin<br />
            <span>Ahmmed</span>
          </h1>
          
          <p className={styles.description}>
            Detail-oriented SQA Engineer experienced in manual, automation, API, and performance testing across web and mobile applications. Skilled in creating structured test cases and identifying defects within Agile workflows to enhance product reliability.
          </p>
          
          <div className={styles.btnGroup}>
            <a href="#contact" className={`btn btn-primary ${styles.btnPrimary}`}>
              <Send size={18} /> Hire Me
            </a>
            <a href="#projects" className={`btn btn-outline ${styles.btnOutline}`}>
              <FolderOpen size={18} /> Projects
            </a>
            <a href="/assets/Tahsin_Ahmmed_CV.pdf" download className={`btn btn-outline ${styles.btnOutline}`}>
              <Download size={18} /> Download CV
            </a>
          </div>
          
          <div className={styles.socialLinks}>
            <a href="https://github.com/Tahsin-ahmmed" target="_blank" rel="noreferrer"><FaGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/taahsin-ahmmed/" target="_blank" rel="noreferrer"><FaLinkedin size={20} /></a>
            <a href="mailto:tahsinahmmed222@gmail.com"><Mail size={20} /></a>
            <a href="https://www.facebook.com/t.ahmmed222/"><FaFacebook size={20} /></a>
            <a href="https://wa.me/8801744688444" target="_blank" rel="noreferrer"><FaWhatsapp size={20} /></a>
          </div>
        </div>
        
        <div className={styles.heroImageContainer}>
          <div className={styles.circleBg}></div>
          <div className={styles.circleLine}></div>
          <div className={styles.imageWrapper}>
            <img src="/assets/profile.jpg" alt="Tahsin Ahmmed" className={styles.profileImg} />
          </div>
          <div className={styles.statusBadge}>
            <span className="tag-dot"></span> Available for Work
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
