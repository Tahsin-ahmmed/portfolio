import React, { useState } from 'react';
import { Lock, KeyRound } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './AdminLoginModal.module.css';

const AdminLoginModal = ({ onSuccess, onClose }) => {
  const [password, setPassword] = useState('');
  const { loginAdmin } = usePortfolio();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = loginAdmin(password);
    if (success && onSuccess) {
      onSuccess();
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.loginCard} onClick={(e) => e.stopPropagation()}>
        <div className={styles.iconCircle}>
          <Lock size={28} />
        </div>

        <h2 className={styles.title}>Admin Access</h2>
        <p className={styles.subtitle}>
          Please enter your secure admin PIN / password to manage portfolio resources and update your CV.
        </p>

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label>Password</label>
            <input
              type="password"
              className={styles.passwordInput}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter PIN / Password..."
              autoFocus
              required
            />
          </div>

          <div className={styles.btnGroup}>
            <button type="button" className={styles.btnCancel} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.btnSubmit}>
              Unlock Dashboard
            </button>
          </div>
        </form>

        <div className={styles.defaultHint}>
          Default PIN: <span>admin123</span>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginModal;
