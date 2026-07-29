import React from 'react';
import { Send, FolderOpen, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import styles from './Hero.module.css';
import { usePortfolio } from '../context/PortfolioContext';

const Hero = () => {
  const { portfolioData } = usePortfolio();
  const hero = portfolioData.hero || {
    firstName: 'Tahsin',
    lastName: 'Ahmmed',
    badge: 'SOFTWARE QUALITY ASSURANCE ENGINEER',
    description: 'Detail-oriented SQA Engineer experienced in manual, automation, API, and performance testing across web and mobile applications. Skilled in creating structured test cases and identifying defects within Agile workflows to enhance product reliability.',
    cvUrl: '/assets/Tahsin_Ahmmed_CV.pdf',
    profileImg: '/assets/profile.jpg',
    statusText: 'Available for Work',
    socials: {
      github: 'https://github.com/Tahsin-ahmmed',
      linkedin: 'https://www.linkedin.com/in/taahsin-ahmmed/',
      email: 'mailto:tahsinahmmed222@gmail.com',
      facebook: 'https://www.facebook.com/t.ahmmed222/',
      whatsapp: 'https://wa.me/8801744688444'
    }
  };

  const socials = hero.socials || {};

  return (
    <section id="home" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>🛡️</span>
            <span>{hero.badge || 'SOFTWARE QUALITY ASSURANCE ENGINEER'}</span>
          </div>
          
          <h1 className={styles.title}>
            {hero.firstName || 'Tahsin'}<br />
            <span>{hero.lastName || 'Ahmmed'}</span>
          </h1>
          
          <p className={styles.description}>
            {hero.description}
          </p>
          
          <div className={styles.btnGroup}>
            <a href="#contact" className={`btn btn-primary ${styles.btnPrimary}`}>
              <Send size={18} /> Hire Me
            </a>
            <a href="#projects" className={`btn btn-outline ${styles.btnOutline}`}>
              <FolderOpen size={18} /> Projects
            </a>
            <a
              href={hero.cvUrl || '/assets/Tahsin_Ahmmed_CV.pdf'}
              download
              target={hero.cvUrl && hero.cvUrl.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className={`btn btn-outline ${styles.btnOutline}`}
            >
              <Download size={18} /> Download CV
            </a>
          </div>
          
          <div className={styles.socialLinks}>
            {socials.github && <a href={socials.github} target="_blank" rel="noreferrer"><FaGithub size={20} /></a>}
            {socials.linkedin && <a href={socials.linkedin} target="_blank" rel="noreferrer"><FaLinkedin size={20} /></a>}
            {socials.email && <a href={socials.email}><Mail size={20} /></a>}
            {socials.facebook && <a href={socials.facebook} target="_blank" rel="noreferrer"><FaFacebook size={20} /></a>}
            {socials.whatsapp && <a href={socials.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp size={20} /></a>}
          </div>
        </div>
        
        <div className={styles.heroImageContainer}>
          <div className={styles.circleBg}></div>
          <div className={styles.circleLine}></div>
          <div className={styles.imageWrapper}>
            <img src={hero.profileImg || '/assets/profile.jpg'} alt={`${hero.firstName} ${hero.lastName}`} className={styles.profileImg} />
          </div>
          <div className={styles.statusBadge}>
            <span className="tag-dot"></span> {hero.statusText || 'Available for Work'}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
