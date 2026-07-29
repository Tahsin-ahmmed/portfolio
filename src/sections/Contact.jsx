import React, { useState } from 'react';
import { Send } from 'lucide-react';
import styles from './Contact.module.css';
import { usePortfolio } from '../context/PortfolioContext';
import IconRenderer from '../components/IconRenderer';

const Contact = () => {
  const [status, setStatus] = useState("");
  const { portfolioData } = usePortfolio();
  const contactData = portfolioData.contact || { description: '', contactInfo: [] };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    
    setStatus("submitting");
    
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="container">
        <div className="section-subtitle">- CONNECT</div>
        <h2 className="section-title">Get in Touch</h2>
        
        <p className={styles.description}>
          {contactData.description}
        </p>

        <div className={styles.grid}>
          {/* Contact Info */}
          <div className={styles.infoCol}>
            <div className={styles.infoCards}>
              {(contactData.contactInfo || []).map((info, index) => (
                <div key={info.id || index} className={`card ${styles.infoCard}`}>
                  <div className={styles.iconContainer}>
                    <IconRenderer iconName={info.iconName || 'Mail'} size={20} className={styles.iconBlue} />
                  </div>
                  <div className={styles.infoContent}>
                    <span className={styles.infoLabel}>{info.label}</span>
                    {info.href ? (
                      <a href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={styles.infoValue}>
                        {info.value}
                      </a>
                    ) : (
                      <div className={styles.infoValue}>{info.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.formCol}>
            <form 
              action="https://formspree.io/f/xyzkqwea" 
              method="POST"
              onSubmit={handleSubmit}
              className={`card ${styles.formCard}`}
            >
              <div className={styles.formGroup}>
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  placeholder="John Doe" 
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  placeholder="john@example.com" 
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  required 
                  placeholder="Hello Tahsin, I'd like to discuss a project..." 
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <p className={styles.successMsg}>
                  Thank you! Your message has been sent successfully.
                </p>
              )}
              {status === "error" && (
                <p className={styles.errorMsg}>
                  Oops! Something went wrong. Please try again later.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
