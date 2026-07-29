import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Publications from './sections/Publications';
import Extracurricular from './sections/Extracurricular';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import AdminDashboard from './components/AdminDashboard';
import AdminLoginModal from './components/AdminLoginModal';

function AppContent() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const { isAuthenticated } = usePortfolio();

  useEffect(() => {
    if (window.location.hash === '#admin') {
      setIsAdminOpen(true);
    }
  }, []);

  if (isAdminOpen) {
    if (!isAuthenticated) {
      return (
        <>
          <div className="bg-grid"></div>
          <Header onOpenAdmin={() => setIsAdminOpen(true)} />
          <main>
            <Hero />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Publications />
            <Extracurricular />
            <Contact />
          </main>
          <Footer />
          <AdminLoginModal
            onSuccess={() => {}}
            onClose={() => setIsAdminOpen(false)}
          />
        </>
      );
    }

    return (
      <>
        <div className="bg-grid"></div>
        <AdminDashboard onClose={() => setIsAdminOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div className="bg-grid"></div>
      <Header onOpenAdmin={() => setIsAdminOpen(true)} />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Publications />
        <Extracurricular />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
}

export default App;
