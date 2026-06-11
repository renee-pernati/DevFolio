import React, { useState } from 'react';
import { Link, Globe, Plus, Trash2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon, YoutubeIcon } from '../../themes/SocialIcons';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionWrapper from '../SectionWrapper';

const SOCIALS = [
  {key: 'github', label: 'GitHub', icon: <GithubIcon size={16} />, placeholder: 'https://github.com/username', color: '#333' },
  {key: 'linkedin', label: 'LinkedIn', icon: <LinkedinIcon size={16} />, placeholder: 'https://linkedin.com/in/username', color: '#0077b5' },
  {key: 'twitter', label: 'Twitter / X', icon: <TwitterIcon size={16} />, placeholder: 'https://twitter.com/username', color: '#1da1f2' },
  {key: 'instagram', label: 'Instagram', icon: <InstagramIcon size={16} />, placeholder: 'https://instagram.com/username', color: '#e1306c' },
  {key: 'youtube', label: 'YouTube', icon: <YoutubeIcon size={16} />, placeholder: 'https://youtube.com/@channel', color: '#ff0000' },
  { key: 'portfolio', label: 'Portfolio Website', icon: <Globe size={16} />, placeholder: 'https://yoursite.com', color: '#6366f1' },
];

export default function SocialForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const social = activePortfolio?.social || {};
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const update = (key, value) => {
    updateActivePortfolio({ social: { ...social, [key]: value } });
  };

  const addCustom = () => {
    if (!newLabel.trim() || !newUrl.trim()) return;
    const custom = [...(social.custom || []), { id: Date.now(), label: newLabel.trim(), url: newUrl.trim() }];
    update('custom', custom);
    setNewLabel('');
    setNewUrl('');
  };

  const removeCustom = (id) => {
    update('custom', (social.custom || []).filter(c => c.id !== id));
  };

  return (
    <SectionWrapper icon={<Link size={18} />} title="Social Links" subtitle="Connect your social profiles and online presence">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        {SOCIALS.map(s => (
          <div key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 'var(--radius-sm)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              background: `${s.color}18`, color: s.color, border: `1px solid ${s.color}30`
            }}>
              {s.icon}
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-muted)', marginBottom: 4 }}>{s.label}</label>
              <input
                value={social[s.key] || ''}
                onChange={e => update(s.key, e.target.value)}
                placeholder={s.placeholder}
                style={{ margin: 0 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Custom links */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 14, color: 'var(--text-secondary)' }}>
          Custom Social Links
        </h3>

        {(social.custom || []).map(c => (
          <div key={c.id} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
            <input value={c.label} readOnly style={{ width: 120, flexShrink: 0 }} />
            <input value={c.url} readOnly style={{ flex: 1 }} />
            <button className="btn-icon" onClick={() => removeCustom(c.id)} style={{ color: 'var(--danger)' }}>
              <Trash2 size={14} />
            </button>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: '0 0 140px', margin: 0 }}>
            <label className="form-label">Label</label>
            <input value={newLabel} onChange={e => setNewLabel(e.target.value)} placeholder="e.g. Dev.to" />
          </div>
          <div className="form-group" style={{ flex: 1, margin: 0 }}>
            <label className="form-label">URL</label>
            <input value={newUrl} onChange={e => setNewUrl(e.target.value)} placeholder="https://..." onKeyDown={e => e.key === 'Enter' && addCustom()} />
          </div>
          <button className="btn btn-secondary btn-sm" style={{ marginBottom: 1 }} onClick={addCustom}>
            <Plus size={13} /> Add
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
