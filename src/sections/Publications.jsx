import { BookOpen, ExternalLink } from 'lucide-react';
import styles from './Publications.module.css';

const Publications = () => {
  const publications = [
    {
      badge: 'IEEE SMC 2025',
      title: 'Green Energy and Latency Aware Computation Intensive Machine Learning Task Offloading in Carbon-Neutral Edge Computing',
      authors: 'Tahsin Ahmmed, WH Zaman, MSI Rimon, P Roy, MA Razzaque, G Fortino, et al.',
      venue: '2025 IEEE International Conference on Systems, Man, and Cybernetics (SMC)',
      link: 'https://ieeexplore.ieee.org/document/11342601'
    },
    {
      badge: 'Future Generation Computer Systems (Submitted - Under Review)',
      title: 'A Multi-Head Attention Enhanced MAPPO Algorithm for Machine Learning-Task Offloading in Carbon-Neutral Collaborative Edge Computing',
      authors: 'Tahsin Ahmmed, MSI Rimon, WH Zaman, P Roy, MA Razzaque, A Alelaiwi, et al.',
      venue: 'Available at SSRN',
      link: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5419157'
    }
  ];

  return (
    <section id="publications" className={styles.publicationsSection}>
      <div className="container">
        <div className="section-subtitle">- RESEARCH & ARTICLES</div>
        <h2 className="section-title">Publications</h2>

        <div className={styles.publicationsList}>
          {publications.map((pub, index) => (
            <div key={index} className={`card ${styles.pubCard}`}>
              <div className={styles.content}>
                <span className={styles.badge}>{pub.badge}</span>
                <h3 className={styles.title}>{pub.title}</h3>
                <p className={styles.authors}>{pub.authors}</p>
                <div className={styles.venue}>
                  <BookOpen size={16} className={styles.iconBlue} /> {pub.venue}
                </div>
              </div>

              <div className={styles.action}>
                <a href={pub.link} className={`btn btn-outline ${styles.btnRead}`}>
                  <ExternalLink size={16} /> Read Paper
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
