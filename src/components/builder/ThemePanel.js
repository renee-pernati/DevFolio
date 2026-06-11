import React from 'react';
import { Palette, Type, CheckCircle } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import SectionWrapper from './SectionWrapper';

export const THEMES = [
  {
    id: 'modern-dark',
    name: 'Modern Dark',
    desc: 'Sleek dark design with purple accents',
    preview: ['#0f0f13', '#1a1a24', '#6366f1'],
    tag: 'Popular',
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    desc: 'Frosted glass UI with vibrant gradients',
    preview: ['#0a0a1a', '#1e1b4b', '#0ea5e9'],
    tag: 'Trendy',
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    desc: 'Clean, minimal design with bold typography',
    preview: ['#ffffff', '#f8fafc', '#1e293b'],
    tag: 'Clean',
  },
  {
    id: 'gradient',
    name: 'Gradient Portfolio',
    desc: 'Bold gradients with vibrant color transitions',
    preview: ['#0f0c29', '#302b63', '#f59e0b'],
    tag: 'Vibrant',
  },
  {
    id: 'creative',
    name: 'Creative Designer',
    desc: 'Artistic layout with creative typography',
    preview: ['#fdf4ff', '#fae8ff', '#ec4899'],
    tag: 'Creative',
  },
];

const FONTS = ['Inter', 'Space Grotesk', 'Fira Code', 'Raleway', 'Poppins', 'DM Sans'];

const ACCENT_COLORS = [
  '#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444',
  '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316',
];

export default function ThemePanel() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();

  const update = (key, value) => updateActivePortfolio({ [key]: value });

  return (
    <SectionWrapper icon={<Palette size={18} />} title="Theme & Style" subtitle="Customize the look and feel of your portfolio">

      {/* Theme selection */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 14 }}>Choose Theme</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {THEMES.map(theme => {
            const isActive = activePortfolio?.theme === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => update('theme', theme.id)}
                style={{
                  background: isActive ? 'rgba(99,102,241,0.08)' : 'var(--bg-secondary)',
                  border: `2px solid ${isActive ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-md)',
                  padding: 14,
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  position: 'relative',
                }}
              >
                {/* Color swatches */}
                <div style={{ display: 'flex', gap: 5 }}>
                  {theme.preview.map((c, i) => (
                    <div key={i} style={{ width: 20, height: 20, borderRadius: 4, background: c, border: '1px solid rgba(255,255,255,0.1)' }} />
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{theme.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{theme.desc}</div>
                </div>
                {isActive && (
                  <div style={{ position: 'absolute', top: 10, right: 10 }}>
                    <CheckCircle size={16} color="var(--primary)" />
                  </div>
                )}
                <span style={{
                  position: 'absolute', top: 10, left: 14,
                  fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5,
                  background: 'rgba(99,102,241,0.15)', color: 'var(--primary-light)',
                  padding: '2px 6px', borderRadius: 4,
                }}>{theme.tag}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent color */}
      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>Accent Color</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          {ACCENT_COLORS.map(color => (
            <button
              key={color}
              onClick={() => update('accentColor', color)}
              style={{
                width: 32, height: 32, borderRadius: '50%', background: color, border: 'none', cursor: 'pointer',
                boxShadow: activePortfolio?.accentColor === color ? `0 0 0 3px var(--bg-primary), 0 0 0 5px ${color}` : 'none',
                transition: 'var(--transition)',
                transform: activePortfolio?.accentColor === color ? 'scale(1.15)' : 'scale(1)',
              }}
            />
          ))}
          <input
            type="color"
            value={activePortfolio?.accentColor || '#6366f1'}
            onChange={e => update('accentColor', e.target.value)}
            style={{ width: 32, height: 32, padding: 0, border: '2px solid var(--border)', borderRadius: '50%', cursor: 'pointer', background: 'none', overflow: 'hidden' }}
            title="Custom color"
          />
        </div>
      </div>

      {/* Font selector */}
      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>
          <Type size={14} style={{ display: 'inline', marginRight: 6 }} />Font Family
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {FONTS.map(font => (
            <button
              key={font}
              onClick={() => update('font', font)}
              style={{
                padding: '10px 14px',
                border: `2px solid ${activePortfolio?.font === font ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: 'var(--radius-sm)',
                background: activePortfolio?.font === font ? 'rgba(99,102,241,0.08)' : 'var(--bg-secondary)',
                color: activePortfolio?.font === font ? 'var(--primary-light)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontFamily: font,
                fontSize: 13,
                fontWeight: 500,
                transition: 'var(--transition)',
                textAlign: 'left',
              }}
            >
              {font}
            </button>
          ))}
        </div>
      </div>

      {/* Portfolio name */}
      <div className="form-group">
        <label className="form-label">Portfolio Name</label>
        <input
          value={activePortfolio?.name || ''}
          onChange={e => update('name', e.target.value)}
          placeholder="My Developer Portfolio"
        />
      </div>
    </SectionWrapper>
  );
}
