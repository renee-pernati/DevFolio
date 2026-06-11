import React, { useState } from 'react';
import { X, FileText, Sparkles } from 'lucide-react';
import styles from './Modal.module.css';

const TEMPLATES = [
  { id: 'blank', name: 'Blank Canvas', desc: 'Start from scratch', icon: '📄' },
  { id: 'developer', name: 'Full Stack Dev', desc: 'Pre-filled for developers', icon: '👨‍💻' },
  { id: 'designer', name: 'UI/UX Designer', desc: 'Tailored for designers', icon: '🎨' },
  { id: 'data', name: 'Data Scientist', desc: 'ML & data focused', icon: '📊' },
];

export default function NewPortfolioModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [selected, setSelected] = useState('blank');

  const handleCreate = () => {
    onCreate(name.trim() || 'My Portfolio');
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <Sparkles size={18} color="var(--primary)" />
            Create New Portfolio
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <div className={styles.modalBody}>
          <div className="form-group">
            <label className="form-label">Portfolio Name</label>
            <input
              autoFocus
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. My Developer Portfolio"
              onKeyDown={e => e.key === 'Enter' && handleCreate()}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Start With</label>
            <div className={styles.templateGrid}>
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  className={`${styles.templateCard} ${selected === t.id ? styles.templateSelected : ''}`}
                  onClick={() => setSelected(t.id)}
                >
                  <span className={styles.templateIcon}>{t.icon}</span>
                  <span className={styles.templateName}>{t.name}</span>
                  <span className={styles.templateDesc}>{t.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleCreate}>
            <FileText size={15} /> Create Portfolio
          </button>
        </div>
      </div>
    </div>
  );
}
