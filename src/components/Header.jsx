import { useState, useEffect } from 'react';
import styles from './Header.module.css';
import { Menu, X } from 'lucide-react';

const Header = ({ onOpenAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [logoClicks, setLogoClicks] = useState(0);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certs', href: '#certs' },
    { name: 'Publications', href: '#publications' },
    { name: 'Extracurricular', href: '#extracurricular' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navLinks.map(link => link.href.substring(1));
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            current = section;
          }
        }
      }
      
      if (current) {
        setActiveSection(current);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Secret keyboard shortcut: Ctrl + Shift + A or Alt + A
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') || (e.altKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        if (onOpenAdmin) {
          onOpenAdmin();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenAdmin]);

  const handleLogoClick = (e) => {
    e.preventDefault();
    const nextClicks = logoClicks + 1;
    if (nextClicks >= 3) {
      setLogoClicks(0);
      if (onOpenAdmin) {
        onOpenAdmin();
      }
    } else {
      setLogoClicks(nextClicks);
      setTimeout(() => {
        setLogoClicks(0);
      }, 800);
    }
    window.location.hash = '#home';
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <a href="#home" onClick={handleLogoClick} title="Tahsin Ahmmed">
            <img src="/assets/logo.png" alt="Tahsin Ahmed Logo" className={styles.logoImg} />
          </a>
        </div>

        <button 
          className={styles.mobileMenuBtn} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={activeSection === link.href.substring(1) ? 'active' : ''}
              onClick={() => {
                setActiveSection(link.href.substring(1));
                setIsMobileMenuOpen(false);
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
