import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import styles from './Contact.module.css';

const Contact = () => {
  const [status, setStatus] = useState("");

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
  const contactInfo = [
    {
      icon: <Mail size={20} className={styles.iconBlue} />,
      label: 'EMAIL',
      value: 'tahsinahmmed222@gmail.com',
      href: 'mailto:tahsinahmmed222@gmail.com'
    },
    {
      icon: <Phone size={20} className={styles.iconBlue} />,
      label: 'PHONE',
      value: '+88 01744688444',
      href: 'tel:+8801744688444'
    },
    {
      icon: <MapPin size={20} className={styles.iconBlue} />,
      label: 'LOCATION',
      value: 'Uttara, Dhaka 1230',
      href: null
    },
    {
      icon: <FaLinkedin size={20} className={styles.iconBlue} />,
      label: 'LINKEDIN',
      value: 'Tahsin Ahmmed',
      href: 'https://www.linkedin.com/in/taahsin-ahmmed/'
    },
    {
      icon: <FaGithub size={20} className={styles.iconBlue} />,
      label: 'GITHUB',
      value: 'Tahsin-ahmmed',
      href: 'https://github.com/Tahsin-ahmmed'
    }
  ];

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="container">
        <div className="section-subtitle">- CONNECT</div>
        <h2 className="section-title">Get in Touch</h2>
        
        <p className={styles.description}>
          I'm currently open to QA opportunities and exciting collaborations. If you're looking for a dedicated SQA Engineer to ensure product quality, streamline testing processes, and deliver reliable software, feel free to get in touch.
        </p>

        <div className={styles.grid}>
          {/* Contact Info */}
          <div className={styles.infoCol}>
            {contactInfo.map((info, index) => (
              <div key={index} className={`card ${styles.infoCard}`}>
                <div className={styles.iconContainer}>
                  {info.icon}
                </div>
                <div className={styles.infoContent}>
                  <h4 className={styles.infoLabel}>{info.label}</h4>
                  {info.href ? (
                    <a href={info.href} className={styles.infoValue} target="_blank" rel="noreferrer">
                      {info.value}
                    </a>
                  ) : (
                    <span className={styles.infoValue}>{info.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className={styles.formCol}>
            {status === "success" ? (
              <div className={`card ${styles.formCard}`} style={{ textAlign: 'center', padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(0, 255, 170, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Send size={28} color="var(--accent-color)" />
                </div>
                <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '1.5rem' }}>Message Sent!</h3>
                <p style={{ color: 'var(--light-slate)', marginBottom: '2rem' }}>Thank you for reaching out. I'll get back to you as soon as possible.</p>
                <button 
                  onClick={() => setStatus("")} 
                  className="btn btn-outline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className={`card ${styles.formCard}`} action="https://formspree.io/f/xaqvljkr" method="POST" onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">FULL NAME *</label>
                    <input type="text" id="name" name="name" placeholder="Your name" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">EMAIL *</label>
                    <input type="email" id="email" name="email" placeholder="name@domain.com" required />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">SUBJECT</label>
                  <input type="text" id="subject" name="subject" placeholder="Project inquiry..." />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">MESSAGE *</label>
                  <textarea id="message" name="message" rows="5" placeholder="Tell me about your QA needs..." required></textarea>
                </div>

                {status === "error" && (
                  <p style={{ color: '#ff6b6b', marginBottom: '1rem', fontSize: '0.9rem' }}>Oops! There was a problem submitting your form. Please try again.</p>
                )}

                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={status === "submitting"}>
                  <Send size={18} /> {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
