import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Save, Download, Eye, EyeOff, Palette,
  ChevronLeft, ChevronRight, Moon, Sun, Wand2, LayoutPanelLeft
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { getCompletionScore } from '../../utils/completion';
import { downloadPortfolioZip } from '../../utils/export';
import BuilderSidebar from './BuilderSidebar';
import PersonalForm from './sections/PersonalForm';
import SocialForm from './sections/SocialForm';
import SkillsForm from './sections/SkillsForm';
import EducationForm from './sections/EducationForm';
import ExperienceForm from './sections/ExperienceForm';
import ProjectsForm from './sections/ProjectsForm';
import CertificationsForm from './sections/CertificationsForm';
import AchievementsForm from './sections/AchievementsForm';
import ThemePanel from './ThemePanel';
import PortfolioPreview from '../preview/PortfolioPreview';
import styles from './Builder.module.css';

const SECTIONS = [
  { id: 'personal', label: 'Personal Info', icon: '👤' },
  { id: 'social', label: 'Social Links', icon: '🔗' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'certifications', label: 'Certifications', icon: '🏆' },
  { id: 'achievements', label: 'Achievements', icon: '⭐' },
  { id: 'theme', label: 'Theme & Style', icon: '🎨' },
];

export default function PortfolioBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { portfolios, activePortfolio, loadPortfolio, createPortfolio, saveActivePortfolio, updateActivePortfolio, isDirty } = usePortfolio();
  const { mode, toggleMode } = useTheme();
  const { toast } = useToast();

  const [activeSection, setActiveSection] = useState('personal');
  const [showPreview, setShowPreview] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [autoSaveTimer, setAutoSaveTimer] = useState(null);
  const saveRef = useRef(null);

  useEffect(() => {
    if (id) {
      const found = portfolios.find(p => p.id === id);
      if (found) loadPortfolio(id);
      else {
        toast.error('Portfolio not found');
        navigate('/dashboard');
      }
    } else if (!activePortfolio) {
      const p = createPortfolio('New Portfolio');
      navigate(`/builder/${p.id}`, { replace: true });
    }
  }, [id]);

  // Auto-save every 30 seconds when dirty
  useEffect(() => {
    if (isDirty) {
      if (autoSaveTimer) clearTimeout(autoSaveTimer);
      const t = setTimeout(() => {
        saveActivePortfolio();
        toast.info('Auto-saved');
      }, 30000);
      setAutoSaveTimer(t);
    }
    return () => { if (autoSaveTimer) clearTimeout(autoSaveTimer); };
  }, [isDirty, activePortfolio]);

  const handleSave = () => {
    saveActivePortfolio();
    toast.success('Portfolio saved!');
  };

  const handleDownload = async () => {
    if (!activePortfolio) return;
    try {
      toast.info('Preparing download...');
      await downloadPortfolioZip(activePortfolio);
      toast.success('Downloaded successfully!');
    } catch (e) {
      toast.error('Download failed: ' + e.message);
    }
  };

  const completion = activePortfolio ? getCompletionScore(activePortfolio) : 0;

  if (!activePortfolio) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
        <div className="spinner" style={{ width: 36, height: 36 }} />
      </div>
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'personal': return <PersonalForm />;
      case 'social': return <SocialForm />;
      case 'skills': return <SkillsForm />;
      case 'education': return <EducationForm />;
      case 'experience': return <ExperienceForm />;
      case 'projects': return <ProjectsForm />;
      case 'certifications': return <CertificationsForm />;
      case 'achievements': return <AchievementsForm />;
      case 'theme': return <ThemePanel />;
      default: return <PersonalForm />;
    }
  };

  return (
    <div className={styles.builderPage}>
      {/* Top Bar */}
      <header className={styles.builderHeader}>
        <div className={styles.headerLeft}>
          <button className="btn btn-ghost btn-sm" onClick={() => { handleSave(); navigate('/dashboard'); }}>
            <ArrowLeft size={15} /> Dashboard
          </button>
          <div className={styles.headerTitle}>
            <span>{activePortfolio.name}</span>
            {isDirty && <span className={styles.dirtyDot} title="Unsaved changes" />}
          </div>
        </div>

        <div className={styles.headerCenter}>
          <div className={styles.completionBar}>
            <span className={styles.completionText}>{completion}% complete</span>
            <div className="progress-bar" style={{ width: 120 }}>
              <div className="progress-fill" style={{ width: `${completion}%` }} />
            </div>
          </div>
        </div>

        <div className={styles.headerRight}>
          <button className="btn btn-ghost btn-sm" onClick={toggleMode} title="Toggle theme">
            {mode === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            className={`btn btn-secondary btn-sm ${showPreview ? styles.previewActive : ''}`}
            onClick={() => setShowPreview(v => !v)}
          >
            {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
            {showPreview ? 'Hide Preview' : 'Preview'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleDownload}>
            <Download size={14} /> Export
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleSave}>
            <Save size={14} /> Save
          </button>
        </div>
      </header>

      <div className={styles.builderBody}>
        {/* Left nav sidebar */}
        <BuilderSidebar
          sections={SECTIONS}
          active={activeSection}
          onSelect={setActiveSection}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(v => !v)}
          portfolio={activePortfolio}
        />

        {/* Form area */}
        <div className={styles.formArea}>
          <div className={styles.formContent}>
            <div className="fade-in" key={activeSection}>
              {renderSection()}
            </div>
          </div>
        </div>

        {/* Preview pane */}
        {showPreview && (
          <div className={styles.previewPane}>
            <div className={styles.previewHeader}>
              <Eye size={14} />
              <span>Live Preview</span>
            </div>
            <div className={styles.previewScroll}>
              <PortfolioPreview portfolio={activePortfolio} scale={0.55} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
