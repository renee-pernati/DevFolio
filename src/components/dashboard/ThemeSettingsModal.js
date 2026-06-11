import React from 'react';
import { X, Palette } from 'lucide-react';
import styles from './Modal.module.css';

export default function ThemeSettingsModal({ portfolio, onClose }) {
  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}><Palette size={18} color="var(--primary)" /> Theme Settings</div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>
        <div className={styles.modalBody}>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Theme settings are available inside the portfolio builder.
          </p>
        </div>
        <div className={styles.modalFooter}>
          <button className="btn btn-primary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
