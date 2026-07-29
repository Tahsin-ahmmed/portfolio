import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultPortfolioData } from '../data/defaultPortfolioData';

const PortfolioContext = createContext();

const LOCAL_STORAGE_KEY = 'tahsin_portfolio_data_v1';
const PASS_STORAGE_KEY = 'tahsin_portfolio_pass_v1';

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultPortfolioData,
          ...parsed,
          hero: parsed.hero || defaultPortfolioData.hero
        };
      }
    } catch (error) {
      console.error('Failed to load portfolio data from localStorage:', error);
    }
    return defaultPortfolioData;
  });

  const [adminPassword, setAdminPassword] = useState(() => {
    return localStorage.getItem(PASS_STORAGE_KEY) || 'admin123';
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(portfolioData));
    } catch (error) {
      console.error('Failed to save portfolio data to localStorage:', error);
    }
  }, [portfolioData]);

  const loginAdmin = (passwordAttempt) => {
    if (passwordAttempt === adminPassword) {
      setIsAuthenticated(true);
      showNotification('Welcome! Admin Dashboard unlocked.', 'success');
      return true;
    } else {
      showNotification('Incorrect admin password. Try "admin123" if default.', 'error');
      return false;
    }
  };

  const logoutAdmin = () => {
    setIsAuthenticated(false);
    showNotification('Admin Dashboard locked securely.', 'success');
  };

  const changeAdminPassword = (newPass) => {
    if (!newPass || newPass.trim().length < 4) {
      showNotification('Password must be at least 4 characters long.', 'error');
      return false;
    }
    setAdminPassword(newPass.trim());
    localStorage.setItem(PASS_STORAGE_KEY, newPass.trim());
    showNotification('Admin password updated successfully!', 'success');
    return true;
  };

  const updateSection = (sectionName, newSectionData) => {
    setPortfolioData((prev) => {
      const updated = {
        ...prev,
        [sectionName]: newSectionData
      };
      return updated;
    });
    showNotification(`Section '${sectionName}' updated successfully!`, 'success');
  };

  const updatePortfolioData = (newData) => {
    setPortfolioData(newData);
    showNotification('All portfolio data updated successfully!', 'success');
  };

  const resetToDefaults = () => {
    setPortfolioData(defaultPortfolioData);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    showNotification('Portfolio reset to default settings!', 'success');
  };

  const exportJSON = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(portfolioData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "portfolio_data_backup.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showNotification('Portfolio backup JSON exported successfully!', 'success');
    } catch (err) {
      console.error('Export failed:', err);
      showNotification('Failed to export backup file.', 'error');
    }
  };

  const importJSON = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      const requiredSections = ['skills', 'projects', 'experience', 'education', 'certs', 'publications', 'extracurricular', 'contact'];
      for (const sec of requiredSections) {
        if (!(sec in parsed)) {
          throw new Error(`Missing required section: ${sec}`);
        }
      }
      setPortfolioData({
        ...defaultPortfolioData,
        ...parsed,
        hero: parsed.hero || defaultPortfolioData.hero
      });
      showNotification('Portfolio data imported successfully!', 'success');
      return true;
    } catch (err) {
      console.error('Import failed:', err);
      showNotification(`Failed to import JSON: ${err.message}`, 'error');
      return false;
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolioData,
        updateSection,
        updatePortfolioData,
        resetToDefaults,
        exportJSON,
        importJSON,
        notification,
        showNotification,
        isAuthenticated,
        loginAdmin,
        logoutAdmin,
        changeAdminPassword
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
