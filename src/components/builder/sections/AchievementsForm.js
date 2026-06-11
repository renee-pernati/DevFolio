import React, { useState } from 'react';
import { Star, Plus, Trash2 } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionWrapper from '../SectionWrapper';

const CATS = ['Award', 'Hackathon', 'Competition', 'Publication', 'Recognition', 'Other'];

const EMPTY = () => ({ id: Date.now(), title: '', category: 'Award', organization: '', date: '', description: '' });

export default function AchievementsForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const achievements = activePortfolio?.achievements || [];

  const add = () => updateActivePortfolio({ achievements: [...achievements, EMPTY()] });
  const update = (id, f, v) => updateActivePortfolio({ achievements: achievements.map(a => a.id === id ? { ...a, [f]: v } : a) });
  const remove = (id) => updateActivePortfolio({ achievements: achievements.filter(a => a.id !== id) });

  const catColors = { Award: '#f59e0b', Hackathon: '#6366f1', Competition: '#0ea5e9', Publication: '#10b981', Recognition: '#ec4899', Other: '#8b5cf6' };

  return (
    <SectionWrapper
      icon={<Star size={18} />}
      title="Achievements"
      subtitle="Awards, hackathons, publications and recognitions"
      action={<button className="btn btn-primary btn-sm" onClick={add}><Plus size={13} /> Add Achievement</button>}
    >
      {achievements.length === 0 ? (
        <div className="empty-state" style={{ padding: 40 }}>
          <Star size={40} />
          <h3>No achievements added</h3>
          <p>Showcase your awards, hackathon wins, publications and more.</p>
          <button className="btn btn-primary" onClick={add}><Plus size={14} /> Add Achievement</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {achievements.map((a, i) => (
            <div key={a.id} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {CATS.map(c => (
                    <button key={c}
                      className="btn btn-sm"
                      style={{
                        padding: '3px 10px', fontSize: 11, borderRadius: 'var(--radius-full)',
                        background: a.category === c ? `${catColors[c]}22` : 'transparent',
                        color: a.category === c ? catColors[c] : 'var(--text-muted)',
                        border: `1px solid ${a.category === c ? catColors[c] + '50' : 'var(--border)'}`,
                      }}
                      onClick={() => update(a.id, 'category', c)}
                    >{c}</button>
                  ))}
                </div>
                <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => remove(a.id)}><Trash2 size={14} /></button>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Title *</label>
                  <input value={a.title} onChange={e => update(a.id, 'title', e.target.value)} placeholder="1st Place — Hackathon 2024" />
                </div>
                <div className="form-group">
                  <label className="form-label">Organization</label>
                  <input value={a.organization} onChange={e => update(a.id, 'organization', e.target.value)} placeholder="HackerEarth, IEEE..." />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input type="month" value={a.date} onChange={e => update(a.id, 'date', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Brief Description</label>
                  <input value={a.description} onChange={e => update(a.id, 'description', e.target.value)} placeholder="Short description..." />
                </div>
              </div>
            </div>
          ))}
          <button className="btn btn-secondary btn-sm" onClick={add} style={{ justifyContent: 'center' }}>
            <Plus size={13} /> Add Another Achievement
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}
