import React, { useState } from 'react';
import { 
  Shield, Plus, Edit2, Trash2, Download, Upload, RotateCcw, 
  X, Check, AlertCircle, ArrowLeft, Lock, KeyRound, FileText, 
  User, Link as LinkIcon 
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './AdminDashboard.module.css';

const AdminDashboard = ({ onClose }) => {
  const { 
    portfolioData, 
    updateSection, 
    updatePortfolioData, 
    resetToDefaults, 
    exportJSON, 
    importJSON, 
    notification, 
    showNotification,
    logoutAdmin,
    changeAdminPassword 
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState('hero');
  const [modalOpen, setModalOpen] = useState(false);
  const [passModalOpen, setPassModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const sectionTabs = [
    { id: 'hero', label: 'Hero / CV' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'certs', label: 'Certs & Awards' },
    { id: 'publications', label: 'Publications' },
    { id: 'extracurricular', label: 'Extracurricular' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleOpenAddModal = () => {
    setEditingItem(null);
    const initialData = {};
    if (activeTab === 'skills') {
      initialData.title = '';
      initialData.iconName = 'Wrench';
      initialData.skills = '';
    } else if (activeTab === 'projects') {
      initialData.title = '';
      initialData.description = '';
      initialData.image = '/assets/advantageShopping.png';
      initialData.tags = '';
      initialData.githubUrl = '';
    } else if (activeTab === 'experience') {
      initialData.role = '';
      initialData.company = '';
      initialData.date = '';
      initialData.description = '';
      initialData.tags = '';
    } else if (activeTab === 'education') {
      initialData.degree = '';
      initialData.institute = '';
      initialData.date = '';
      initialData.iconName = 'GraduationCap';
      initialData.highlights = '';
    } else if (activeTab === 'certs') {
      initialData.title = '';
      initialData.description = '';
      initialData.iconName = 'Medal';
    } else if (activeTab === 'publications') {
      initialData.badge = '';
      initialData.title = '';
      initialData.authors = '';
      initialData.venue = '';
      initialData.link = '';
    } else if (activeTab === 'extracurricular') {
      initialData.title = '';
      initialData.date = '';
      initialData.subtitle = '';
      initialData.points = '';
    } else if (activeTab === 'contact') {
      initialData.label = '';
      initialData.value = '';
      initialData.href = '';
      initialData.iconName = 'Mail';
    }
    setFormData(initialData);
    setModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    const formCopy = { ...item };
    if (activeTab === 'skills' && Array.isArray(item.skills)) {
      formCopy.skills = item.skills.join(', ');
    } else if (activeTab === 'projects') {
      formCopy.tags = Array.isArray(item.tags) ? item.tags.join(', ') : '';
      formCopy.githubUrl = item.links && item.links[0] ? item.links[0].url : '';
    } else if (activeTab === 'experience' && Array.isArray(item.tags)) {
      formCopy.tags = item.tags.join(', ');
    } else if (activeTab === 'education' && Array.isArray(item.highlights)) {
      formCopy.highlights = item.highlights.map(h => h.text).join('\n');
    } else if (activeTab === 'extracurricular' && Array.isArray(item.points)) {
      formCopy.points = item.points.join('\n');
    }
    setFormData(formCopy);
    setModalOpen(true);
  };

  const handleDeleteItem = (itemToDelete) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    if (activeTab === 'extracurricular') {
      const updatedRoles = portfolioData.extracurricular.leadershipRoles.filter(
        item => item.id !== itemToDelete.id && item.title !== itemToDelete.title
      );
      updateSection('extracurricular', {
        ...portfolioData.extracurricular,
        leadershipRoles: updatedRoles
      });
    } else if (activeTab === 'contact') {
      const updatedInfo = portfolioData.contact.contactInfo.filter(
        item => item.id !== itemToDelete.id && item.label !== itemToDelete.label
      );
      updateSection('contact', {
        ...portfolioData.contact,
        contactInfo: updatedInfo
      });
    } else {
      const currentList = portfolioData[activeTab] || [];
      const updatedList = currentList.filter(
        item => item.id !== itemToDelete.id && item.title !== itemToDelete.title && item.role !== itemToDelete.role
      );
      updateSection(activeTab, updatedList);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const newObj = { ...formData };
    newObj.id = editingItem ? editingItem.id : `${activeTab}-${Date.now()}`;

    if (activeTab === 'skills') {
      newObj.skills = typeof formData.skills === 'string'
        ? formData.skills.split(',').map(s => s.trim()).filter(Boolean)
        : formData.skills;
    } else if (activeTab === 'projects') {
      newObj.tags = typeof formData.tags === 'string'
        ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        : formData.tags;
      newObj.links = [
        { label: 'GitHub', url: formData.githubUrl || '#', iconName: 'FaGithub' }
      ];
    } else if (activeTab === 'experience') {
      newObj.tags = typeof formData.tags === 'string'
        ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        : formData.tags;
    } else if (activeTab === 'education') {
      const lines = typeof formData.highlights === 'string'
        ? formData.highlights.split('\n').map(l => l.trim()).filter(Boolean)
        : [];
      newObj.highlights = lines.map((line, idx) => ({
        text: line,
        iconName: idx === 0 ? 'Star' : 'Trophy',
        isGreen: idx === 0
      }));
    } else if (activeTab === 'extracurricular') {
      newObj.points = typeof formData.points === 'string'
        ? formData.points.split('\n').map(p => p.trim()).filter(Boolean)
        : formData.points;
    }

    if (activeTab === 'extracurricular') {
      const currentRoles = [...(portfolioData.extracurricular.leadershipRoles || [])];
      let updatedRoles;
      if (editingItem) {
        updatedRoles = currentRoles.map(item => item.id === editingItem.id ? newObj : item);
      } else {
        updatedRoles = [newObj, ...currentRoles];
      }
      updateSection('extracurricular', {
        ...portfolioData.extracurricular,
        leadershipRoles: updatedRoles
      });
    } else if (activeTab === 'contact') {
      const currentInfo = [...(portfolioData.contact.contactInfo || [])];
      let updatedInfo;
      if (editingItem) {
        updatedInfo = currentInfo.map(item => item.id === editingItem.id ? newObj : item);
      } else {
        updatedInfo = [...currentInfo, newObj];
      }
      updateSection('contact', {
        ...portfolioData.contact,
        contactInfo: updatedInfo
      });
    } else {
      const currentList = [...(portfolioData[activeTab] || [])];
      let updatedList;
      if (editingItem) {
        updatedList = currentList.map(item => item.id === editingItem.id ? newObj : item);
      } else {
        updatedList = [newObj, ...currentList];
      }
      updateSection(activeTab, updatedList);
    }

    setModalOpen(false);
  };

  const handleImportFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      importJSON(event.target.result);
    };
    reader.readAsText(file);
  };

  const renderSectionContent = () => {
    if (activeTab === 'hero') {
      const hero = portfolioData.hero || {};

      return (
        <div>
          <div className={styles.sectionHeader}>
            <h2>Hero Section & CV Download URL</h2>
          </div>

          <div className={styles.itemCard} style={{ marginBottom: '24px' }}>
            <div className={styles.itemContent}>
              <h3 style={{ color: '#38bdf8', marginBottom: '16px' }}>
                <FileText size={20} style={{ display: 'inline', marginRight: '8px' }} />
                CV & Resume Settings
              </h3>
              <p>You can paste any file URL here (e.g. <code>/assets/Tahsin_Ahmmed_CV.pdf</code> or a Google Drive direct download link). This URL is used by the <strong>Download CV</strong> button on the home page.</p>

              <div className={styles.formGroup} style={{ marginTop: '16px' }}>
                <label>CV Download URL</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={hero.cvUrl || ''}
                  onChange={(e) => {
                    updateSection('hero', { ...hero, cvUrl: e.target.value });
                  }}
                  placeholder="/assets/Tahsin_Ahmmed_CV.pdf or Google Drive link"
                />
              </div>
            </div>
          </div>

          <div className={styles.itemCard} style={{ marginBottom: '24px' }}>
            <div className={styles.itemContent}>
              <h3 style={{ color: '#38bdf8', marginBottom: '16px' }}>
                <User size={20} style={{ display: 'inline', marginRight: '8px' }} />
                Personal Info & Status
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div className={styles.formGroup}>
                  <label>First Name</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.firstName || ''}
                    onChange={(e) => updateSection('hero', { ...hero, firstName: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Last Name</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.lastName || ''}
                    onChange={(e) => updateSection('hero', { ...hero, lastName: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.formGroup} style={{ marginBottom: '16px' }}>
                <label>Badge / Top Subtitle</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={hero.badge || ''}
                  onChange={(e) => updateSection('hero', { ...hero, badge: e.target.value })}
                />
              </div>

              <div className={styles.formGroup} style={{ marginBottom: '16px' }}>
                <label>Status Text (e.g. Available for Work)</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={hero.statusText || ''}
                  onChange={(e) => updateSection('hero', { ...hero, statusText: e.target.value })}
                />
              </div>

              <div className={styles.formGroup} style={{ marginBottom: '16px' }}>
                <label>Profile Image Path / URL</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={hero.profileImg || ''}
                  onChange={(e) => updateSection('hero', { ...hero, profileImg: e.target.value })}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Bio / Summary Text</label>
                <textarea
                  className={styles.textareaField}
                  value={hero.description || ''}
                  onChange={(e) => updateSection('hero', { ...hero, description: e.target.value })}
                  rows={4}
                />
              </div>
            </div>
          </div>

          <div className={styles.itemCard}>
            <div className={styles.itemContent}>
              <h3 style={{ color: '#38bdf8', marginBottom: '16px' }}>
                <LinkIcon size={20} style={{ display: 'inline', marginRight: '8px' }} />
                Social Links (Hero Icons)
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className={styles.formGroup}>
                  <label>GitHub URL</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.socials?.github || ''}
                    onChange={(e) => updateSection('hero', { ...hero, socials: { ...hero.socials, github: e.target.value } })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>LinkedIn URL</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.socials?.linkedin || ''}
                    onChange={(e) => updateSection('hero', { ...hero, socials: { ...hero.socials, linkedin: e.target.value } })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Email Link (mailto:...)</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.socials?.email || ''}
                    onChange={(e) => updateSection('hero', { ...hero, socials: { ...hero.socials, email: e.target.value } })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Facebook URL</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.socials?.facebook || ''}
                    onChange={(e) => updateSection('hero', { ...hero, socials: { ...hero.socials, facebook: e.target.value } })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>WhatsApp Link (https://wa.me/...)</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={hero.socials?.whatsapp || ''}
                    onChange={(e) => updateSection('hero', { ...hero, socials: { ...hero.socials, whatsapp: e.target.value } })}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'extracurricular') {
      const roles = portfolioData.extracurricular.leadershipRoles || [];
      const vol = portfolioData.extracurricular.volunteeringExperience || [];

      return (
        <div>
          <div className={styles.sectionHeader}>
            <h2>Leadership Roles</h2>
            <button className={`${styles.btnAction} ${styles.btnPrimary}`} onClick={handleOpenAddModal}>
              <Plus size={16} /> Add Role
            </button>
          </div>
          <div className={styles.itemsGrid}>
            {roles.map((item, index) => (
              <div key={item.id || index} className={styles.itemCard}>
                <div className={styles.itemContent}>
                  <h3>{item.title}</h3>
                  <p><strong>{item.date}</strong> | {item.subtitle}</p>
                  <ul style={{ paddingLeft: '20px', color: '#cbd5e1', fontSize: '0.85rem' }}>
                    {item.points && item.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.cardActions}>
                  <button className={`${styles.btnAction} ${styles.btnOutline}`} onClick={() => handleOpenEditModal(item)}>
                    <Edit2 size={14} /> Edit
                  </button>
                  <button className={`${styles.btnAction} ${styles.btnDanger}`} onClick={() => handleDeleteItem(item)}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px' }}>
            <div className={styles.sectionHeader}>
              <h2>Volunteering Experience (Text List)</h2>
            </div>
            <div className={styles.itemCard}>
              <div className={styles.itemContent}>
                <p>One line per volunteering item:</p>
                <textarea
                  className={styles.textareaField}
                  value={vol.join('\n')}
                  onChange={(e) => {
                    const lines = e.target.value.split('\n').map(l => l.trim()).filter(Boolean);
                    updateSection('extracurricular', {
                      ...portfolioData.extracurricular,
                      volunteeringExperience: lines
                    });
                  }}
                  rows={6}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'contact') {
      const contactInfo = portfolioData.contact.contactInfo || [];

      return (
        <div>
          <div className={styles.sectionHeader}>
            <h2>Contact Description Text</h2>
          </div>
          <div className={styles.itemCard} style={{ marginBottom: '32px' }}>
            <textarea
              className={styles.textareaField}
              value={portfolioData.contact.description || ''}
              onChange={(e) => {
                updateSection('contact', {
                  ...portfolioData.contact,
                  description: e.target.value
                });
              }}
              rows={3}
            />
          </div>

          <div className={styles.sectionHeader}>
            <h2>Contact Details List</h2>
            <button className={`${styles.btnAction} ${styles.btnPrimary}`} onClick={handleOpenAddModal}>
              <Plus size={16} /> Add Contact Item
            </button>
          </div>

          <div className={styles.itemsGrid}>
            {contactInfo.map((item, index) => (
              <div key={item.id || index} className={styles.itemCard}>
                <div className={styles.itemContent}>
                  <h3>{item.label}</h3>
                  <p><strong>Value:</strong> {item.value}</p>
                  <p><strong>URL:</strong> {item.href || 'None'}</p>
                </div>
                <div className={styles.cardActions}>
                  <button className={`${styles.btnAction} ${styles.btnOutline}`} onClick={() => handleOpenEditModal(item)}>
                    <Edit2 size={14} /> Edit
                  </button>
                  <button className={`${styles.btnAction} ${styles.btnDanger}`} onClick={() => handleDeleteItem(item)}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    const currentList = portfolioData[activeTab] || [];

    return (
      <div>
        <div className={styles.sectionHeader}>
          <h2>{sectionTabs.find(t => t.id === activeTab)?.label} Resources</h2>
          <button className={`${styles.btnAction} ${styles.btnPrimary}`} onClick={handleOpenAddModal}>
            <Plus size={16} /> Add New Resource
          </button>
        </div>

        <div className={styles.itemsGrid}>
          {currentList.map((item, index) => (
            <div key={item.id || index} className={styles.itemCard}>
              <div className={styles.itemContent}>
                <h3>{item.title || item.role || item.degree || item.badge}</h3>
                {item.company && <p><strong>Company:</strong> {item.company} ({item.date})</p>}
                {item.institute && <p><strong>Institute:</strong> {item.institute} ({item.date})</p>}
                {item.description && <p>{item.description}</p>}
                {item.authors && <p><strong>Authors:</strong> {item.authors}</p>}

                {(item.skills || item.tags) && (
                  <div className={styles.tagsContainer}>
                    {(item.skills || item.tags).map((tag, idx) => (
                      <span key={idx} className={styles.tagChip}>{tag}</span>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.cardActions}>
                <button className={`${styles.btnAction} ${styles.btnOutline}`} onClick={() => handleOpenEditModal(item)}>
                  <Edit2 size={14} /> Edit
                </button>
                <button className={`${styles.btnAction} ${styles.btnDanger}`} onClick={() => handleDeleteItem(item)}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={styles.adminWrapper}>
      <div className={styles.topBar}>
        <div className={styles.titleArea}>
          <h1><Shield size={24} style={{ display: 'inline', marginRight: '8px' }} /> Portfolio Admin Dashboard</h1>
          <p>Manage all your sections and CV URL in real-time. Protected by admin password.</p>
        </div>

        <div className={styles.actionsGroup}>
          <button 
            className={`${styles.btnAction} ${styles.btnOutline}`}
            onClick={() => {
              setNewPassword('');
              setPassModalOpen(true);
            }}
            title="Change your Admin PIN / Password"
          >
            <KeyRound size={16} /> Change PIN
          </button>

          <button className={`${styles.btnAction} ${styles.btnOutline}`} onClick={exportJSON}>
            <Download size={16} /> Export JSON
          </button>
          
          <label className={`${styles.btnAction} ${styles.btnOutline}`} style={{ cursor: 'pointer' }}>
            <Upload size={16} /> Import JSON
            <input type="file" accept=".json" onChange={handleImportFile} style={{ display: 'none' }} />
          </label>

          <button
            className={`${styles.btnAction} ${styles.btnDanger}`}
            onClick={() => {
              if (window.confirm('Are you sure you want to reset all portfolio data back to defaults?')) {
                resetToDefaults();
              }
            }}
          >
            <RotateCcw size={16} /> Reset
          </button>

          <button 
            className={`${styles.btnAction} ${styles.btnDanger}`} 
            onClick={() => {
              logoutAdmin();
              onClose();
            }}
            title="Lock Dashboard & Logout"
          >
            <Lock size={16} /> Lock
          </button>

          <button className={`${styles.btnAction} ${styles.btnPrimary}`} onClick={onClose}>
            <ArrowLeft size={16} /> Back to Site
          </button>
        </div>
      </div>

      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarTitle}>All Sections</div>
          {sectionTabs.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        <main className={styles.mainPanel}>
          {renderSectionContent()}
        </main>
      </div>

      {/* Change Password Modal */}
      {passModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox} style={{ maxWidth: '400px' }}>
            <div className={styles.modalHeader}>
              <h3>Change Admin Password</h3>
              <button onClick={() => setPassModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (changeAdminPassword(newPassword)) {
                setPassModalOpen(false);
              }
            }}>
              <div className={styles.formGroup}>
                <label>New PIN / Password</label>
                <input
                  type="password"
                  className={styles.inputField}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new PIN (min 4 chars)..."
                  required
                />
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={`${styles.btnAction} ${styles.btnOutline}`} onClick={() => setPassModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className={`${styles.btnAction} ${styles.btnPrimary}`}>
                  Update PIN
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CRUD Modal */}
      {modalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div className={styles.modalHeader}>
              <h3>{editingItem ? 'Edit Resource' : 'Add New Resource'}</h3>
              <button onClick={() => setModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              {(activeTab === 'skills' || activeTab === 'projects' || activeTab === 'certs' || activeTab === 'publications' || activeTab === 'extracurricular') && (
                <div className={styles.formGroup}>
                  <label>Title / Heading</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
              )}

              {activeTab === 'experience' && (
                <>
                  <div className={styles.formGroup}>
                    <label>Role / Job Title</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.role || ''}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Company Name</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.company || ''}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Date Range (e.g. July 2025 - Present)</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.date || ''}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                </>
              )}

              {activeTab === 'education' && (
                <>
                  <div className={styles.formGroup}>
                    <label>Degree Name</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.degree || ''}
                      onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Institute / University</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.institute || ''}
                      onChange={(e) => setFormData({ ...formData, institute: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Academic Year / Date</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.date || ''}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Highlights (One per line, e.g. CGPA: 3.84 / 4.00)</label>
                    <textarea
                      className={styles.textareaField}
                      value={formData.highlights || ''}
                      onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                      rows={3}
                    />
                  </div>
                </>
              )}

              {(activeTab === 'projects' || activeTab === 'experience' || activeTab === 'certs') && (
                <div className={styles.formGroup}>
                  <label>Description</label>
                  <textarea
                    className={styles.textareaField}
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>
              )}

              {activeTab === 'projects' && (
                <>
                  <div className={styles.formGroup}>
                    <label>Image Path / URL</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.image || ''}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>GitHub Repository URL</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.githubUrl || ''}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    />
                  </div>
                </>
              )}

              {(activeTab === 'skills' || activeTab === 'projects' || activeTab === 'experience') && (
                <div className={styles.formGroup}>
                  <label>{activeTab === 'skills' ? 'Skills List (Comma separated)' : 'Tags List (Comma separated)'}</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={activeTab === 'skills' ? (formData.skills || '') : (formData.tags || '')}
                    onChange={(e) => {
                      if (activeTab === 'skills') {
                        setFormData({ ...formData, skills: e.target.value });
                      } else {
                        setFormData({ ...formData, tags: e.target.value });
                      }
                    }}
                  />
                </div>
              )}

              {activeTab === 'publications' && (
                <>
                  <div className={styles.formGroup}>
                    <label>Badge (e.g. IEEE SMC 2025)</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.badge || ''}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Authors</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.authors || ''}
                      onChange={(e) => setFormData({ ...formData, authors: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Venue / Conference</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.venue || ''}
                      onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Paper URL</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.link || ''}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    />
                  </div>
                </>
              )}

              {activeTab === 'extracurricular' && (
                <>
                  <div className={styles.formGroup}>
                    <label>Date / Duration</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.date || ''}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Subtitle / Role Name</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.subtitle || ''}
                      onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Key Contributions (One per line)</label>
                    <textarea
                      className={styles.textareaField}
                      value={formData.points || ''}
                      onChange={(e) => setFormData({ ...formData, points: e.target.value })}
                      rows={4}
                    />
                  </div>
                </>
              )}

              {activeTab === 'contact' && (
                <>
                  <div className={styles.formGroup}>
                    <label>Label (e.g. EMAIL, PHONE, LINKEDIN)</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.label || ''}
                      onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Value (e.g. tahsin@example.com)</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.value || ''}
                      onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Link / Href (Optional, e.g. mailto:tahsin@example.com)</label>
                    <input
                      type="text"
                      className={styles.inputField}
                      value={formData.href || ''}
                      onChange={(e) => setFormData({ ...formData, href: e.target.value })}
                    />
                  </div>
                </>
              )}

              <div className={styles.modalActions}>
                <button type="button" className={`${styles.btnAction} ${styles.btnOutline}`} onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className={`${styles.btnAction} ${styles.btnPrimary}`}>
                  Save Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {notification && (
        <div className={`${styles.toast} ${notification.type === 'error' ? styles.toastError : styles.toastSuccess}`}>
          {notification.type === 'error' ? <AlertCircle size={18} /> : <Check size={18} />}
          <span>{notification.message}</span>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
