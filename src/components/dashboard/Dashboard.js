import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, LayoutDashboard, FolderOpen, Settings, Moon, Sun,
  LogOut, Code2, User, ChevronRight, Edit3, Trash2, Download,
  Copy, BarChart2, Clock, Star, Zap, TrendingUp, FileText, Globe
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePortfolio } from '../../context/PortfolioContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { getCompletionScore } from '../../utils/completion';
import { downloadPortfolioZip } from '../../utils/export';
import NewPortfolioModal from './NewPortfolioModal';
import ThemeSettingsModal from './ThemeSettingsModal';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { portfolios, createPortfolio, deletePortfolio, duplicatePortfolio, loadPortfolio } = usePortfolio();
  const { mode, toggleMode } = useTheme();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [showNew, setShowNew] = useState(false);
  const [showTheme, setShowTheme] = useState(null);
  const [activeTab, setActiveTab] = useState('portfolios');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleCreate = (name) => {
    const p = createPortfolio(name);
    toast.success('Portfolio created!');
    navigate(`/builder/${p.id}`);
    setShowNew(false);
  };

  const handleEdit = (p) => {
    loadPortfolio(p.id);
    navigate(`/builder/${p.id}`);
  };

  const handleDelete = (id) => {
    deletePortfolio(id);
    setDeleteConfirm(null);
    toast.success('Portfolio deleted');
  };

  const handleDuplicate = (id) => {
    duplicatePortfolio(id);
    toast.success('Portfolio duplicated');
  };

  const handleDownload = async (p) => {
    try {
      toast.info('Preparing download...');
      await downloadPortfolioZip(p);
      toast.success('Portfolio downloaded!');
    } catch {
      toast.error('Download failed');
    }
  };

  const totalPortfolios = portfolios.length;
  const avgCompletion = totalPortfolios
    ? Math.round(portfolios.reduce((s, p) => s + getCompletionScore(p), 0) / totalPortfolios)
    : 0;

  const stats = [
    { icon: <FolderOpen size={20} />, label: 'Total Portfolios', value: totalPortfolios, color: '#6366f1' },
    { icon: <TrendingUp size={20} />, label: 'Avg Completion', value: `${avgCompletion}%`, color: '#10b981' },
    { icon: <Star size={20} />, label: 'Themes Used', value: [...new Set(portfolios.map(p => p.theme))].length, color: '#f59e0b' },
    { icon: <Zap size={20} />, label: 'Projects Added', value: portfolios.reduce((s, p) => s + (p.projects?.length || 0), 0), color: '#0ea5e9' },
  ];

  return (
    <div className={styles.dashPage}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <Code2 size={22} />
          <span>DevFolio</span>
        </div>

        <nav className={styles.nav}>
          {[
            { id: 'portfolios', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
            { id: 'analytics', icon: <BarChart2 size={18} />, label: 'Analytics' },
            { id: 'settings', icon: <Settings size={18} />, label: 'Settings' },
          ].map(item => (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeTab === item.id ? styles.navActive : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <button className={styles.navItem} onClick={toggleMode}>
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            <span>{mode === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className={styles.userMeta}>
              <span className={styles.userName}>{user?.name || 'User'}</span>
              <span className={styles.userEmail}>{user?.email}</span>
            </div>
            <button className="btn-icon" onClick={() => { logout(); navigate('/login'); }} title="Logout">
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.topBar}>
          <div>
            <h1 className={styles.pageTitle}>
              {activeTab === 'portfolios' && 'My Portfolios'}
              {activeTab === 'analytics' && 'Analytics'}
              {activeTab === 'settings' && 'Settings'}
            </h1>
            <p className={styles.pageSubtitle}>
              {activeTab === 'portfolios' && `${totalPortfolios} portfolio${totalPortfolios !== 1 ? 's' : ''} • ${avgCompletion}% avg completion`}
              {activeTab === 'analytics' && 'Track your portfolio performance'}
              {activeTab === 'settings' && 'Manage your account settings'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button className="btn btn-secondary btn-sm" onClick={toggleMode}>
              {mode === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              {mode === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button className="btn btn-primary" onClick={() => setShowNew(true)}>
              <Plus size={16} /> New Portfolio
            </button>
          </div>
        </header>

        {/* Content */}
        <div className={styles.content}>
          {activeTab === 'portfolios' && (
            <>
              {/* Stats */}
              <div className={styles.statsGrid}>
                {stats.map((s, i) => (
                  <div key={i} className={styles.statCard}>
                    <div className={styles.statIcon} style={{ background: `${s.color}18`, color: s.color }}>
                      {s.icon}
                    </div>
                    <div>
                      <div className={styles.statValue}>{s.value}</div>
                      <div className={styles.statLabel}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Portfolios grid */}
              {portfolios.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}><FileText size={48} /></div>
                  <h2>No portfolios yet</h2>
                  <p>Create your first portfolio to showcase your work to the world.</p>
                  <button className="btn btn-primary btn-lg" onClick={() => setShowNew(true)}>
                    <Plus size={18} /> Create First Portfolio
                  </button>
                </div>
              ) : (
                <div className={styles.portfolioGrid}>
                  {/* Create new card */}
                  <button className={styles.createCard} onClick={() => setShowNew(true)}>
                    <div className={styles.createCardInner}>
                      <Plus size={28} />
                      <span>New Portfolio</span>
                    </div>
                  </button>

                  {portfolios.map(p => {
                    const completion = getCompletionScore(p);
                    const themeColors = {
                      'modern-dark': '#6366f1',
                      'glassmorphism': '#0ea5e9',
                      'minimal-white': '#6b7280',
                      'gradient': '#f59e0b',
                      'creative': '#ec4899',
                    };
                    const color = themeColors[p.theme] || '#6366f1';

                    return (
                      <div key={p.id} className={styles.portfolioCard}>
                        <div className={styles.portfolioCardHeader} style={{ background: `linear-gradient(135deg, ${color}22, ${color}08)` }}>
                          <div className={styles.portfolioThemeBadge} style={{ background: `${color}25`, color }}>
                            <Globe size={12} />
                            {p.theme.replace(/-/g, ' ')}
                          </div>
                          <div className={styles.portfolioActions}>
                            <button className="btn-icon" title="Edit" onClick={() => handleEdit(p)}>
                              <Edit3 size={14} />
                            </button>
                            <button className="btn-icon" title="Duplicate" onClick={() => handleDuplicate(p.id)}>
                              <Copy size={14} />
                            </button>
                            <button className="btn-icon" title="Download" onClick={() => handleDownload(p)}>
                              <Download size={14} />
                            </button>
                            <button className="btn-icon" title="Delete"
                              style={{ color: 'var(--danger)' }}
                              onClick={() => setDeleteConfirm(p.id)}>
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div className={styles.portfolioCardBody}>
                          <h3 className={styles.portfolioName}>{p.name}</h3>
                          {p.personal?.fullName && (
                            <p className={styles.portfolioSubname}>{p.personal.fullName}</p>
                          )}
                          <div className={styles.completionRow}>
                            <span className={styles.completionLabel}>Completion</span>
                            <span className={styles.completionValue} style={{ color }}>{completion}%</span>
                          </div>
                          <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${completion}%`, background: `linear-gradient(90deg, ${color}, ${color}bb)` }} />
                          </div>
                          <div className={styles.portfolioMeta}>
                            <span className={styles.metaItem}>
                              <Clock size={11} />
                              {new Date(p.updatedAt).toLocaleDateString()}
                            </span>
                            <span className={styles.metaItem}>
                              <FolderOpen size={11} />
                              {p.projects?.length || 0} projects
                            </span>
                          </div>
                          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
                            onClick={() => handleEdit(p)}>
                            Edit Portfolio <ChevronRight size={14} />
                          </button>
                        </div>

                        {/* Delete confirm */}
                        {deleteConfirm === p.id && (
                          <div className={styles.deleteOverlay}>
                            <p>Delete this portfolio?</p>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                              <button className="btn btn-secondary btn-sm" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {activeTab === 'analytics' && <AnalyticsTab portfolios={portfolios} />}
          {activeTab === 'settings' && <SettingsTab user={user} logout={logout} navigate={navigate} toast={toast} />}
        </div>
      </main>

      {showNew && <NewPortfolioModal onClose={() => setShowNew(false)} onCreate={handleCreate} />}
      {showTheme && <ThemeSettingsModal portfolio={showTheme} onClose={() => setShowTheme(null)} />}
    </div>
  );
}

function AnalyticsTab({ portfolios }) {
  const total = portfolios.length;
  const totalProjects = portfolios.reduce((s, p) => s + (p.projects?.length || 0), 0);
  const totalSkills = portfolios.reduce((s, p) => {
    const sk = p.skills || {};
    return s + Object.values(sk).flat().length;
  }, 0);
  const avgCompletion = total ? Math.round(portfolios.reduce((s, p) => s + getCompletionScore(p), 0) / total) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {[
          { label: 'Portfolios Created', value: total, icon: '📁' },
          { label: 'Projects Showcased', value: totalProjects, icon: '🚀' },
          { label: 'Skills Listed', value: totalSkills, icon: '⚡' },
          { label: 'Avg Completion', value: `${avgCompletion}%`, icon: '📊' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {portfolios.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: 16, fontSize: 16, fontWeight: 600 }}>Portfolio Completion</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {portfolios.map(p => {
              const score = getCompletionScore(p);
              return (
                <div key={p.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{p.name}</span>
                    <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{score}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${score}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function SettingsTab({ user, logout, navigate, toast }) {
  const [name, setName] = useState(user?.name || '');

  const handleSave = () => {
    toast.success('Settings saved');
  };

  return (
    <div style={{ maxWidth: 560 }}>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Account Information</h3>
        <div className="form-group">
          <label className="form-label">Display Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input value={user?.email || ''} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
        </div>
        <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: 'var(--danger)' }}>Danger Zone</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
          Sign out of your account. Your portfolios are saved locally.
        </p>
        <button className="btn btn-danger" onClick={() => { logout(); navigate('/login'); }}>
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </div>
  );
}
