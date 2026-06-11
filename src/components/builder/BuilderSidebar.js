import React from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { getCompletionScore, getSectionScore } from '../../utils/completion';
import styles from './BuilderSidebar.module.css';

export default function BuilderSidebar({ sections, active, onSelect, collapsed, onToggle, portfolio }) {
  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.sidebarHeader}>
        {!collapsed && <span className={styles.sidebarTitle}>Sections</span>}
        <button className="btn-icon" onClick={onToggle}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className={styles.nav}>
        {sections.map(section => {
          const sectionScore = getSectionScore(portfolio, section.id);
          const isDone = sectionScore === 100;
          const hasContent = sectionScore > 0;

          return (
            <button
              key={section.id}
              className={`${styles.navItem} ${active === section.id ? styles.active : ''}`}
              onClick={() => onSelect(section.id)}
              title={collapsed ? section.label : undefined}
            >
              <span className={styles.icon}>{section.icon}</span>
              {!collapsed && (
                <>
                  <span className={styles.label}>{section.label}</span>
                  <span className={`${styles.indicator} ${isDone ? styles.done : hasContent ? styles.partial : ''}`}>
                    {isDone && <CheckCircle size={12} />}
                  </span>
                </>
              )}
              {collapsed && hasContent && (
                <span className={styles.collapsedDot} style={{ background: isDone ? 'var(--success)' : 'var(--accent)' }} />
              )}
            </button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className={styles.sidebarFooter}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>Overall Progress</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${getCompletionScore(portfolio)}%` }} />
          </div>
          <div style={{ fontSize: 11, color: 'var(--primary-light)', marginTop: 4, textAlign: 'right' }}>
            {getCompletionScore(portfolio)}%
          </div>
        </div>
      )}
    </aside>
  );
}
