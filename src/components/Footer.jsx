const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer style={{ 
      textAlign: 'center', 
      padding: '2rem 0', 
      color: 'var(--text-secondary)',
      fontSize: '0.85rem',
      borderTop: '1px solid var(--border-color)',
      marginTop: '4rem'
    }}>
      <p>&copy; {currentYear} Tahsin Ahmmed. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
