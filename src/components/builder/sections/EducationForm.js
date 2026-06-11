import React, { useState } from 'react';
import { GraduationCap, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionWrapper from '../SectionWrapper';

const EMPTY = () => ({ id: Date.now(), institution: '', degree: '', startYear: '', endYear: '', grade: '', description: '' });

function EducationCard({ item, index, onUpdate, onRemove }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: 14, overflow: 'hidden' }}>
      <div
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', cursor: 'pointer', background: 'var(--bg-card)' }}
        onClick={() => setExpanded(e => !e)}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {item.institution || `Education ${index + 1}`}
          </div>
          {item.degree && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{item.degree}</div>}
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={e => { e.stopPropagation(); onRemove(); }}>
            <Trash2 size={14} />
          </button>
          {expanded ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
        </div>
      </div>

      {expanded && (
        <div style={{ padding: 16 }}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Institution *</label>
              <input value={item.institution} onChange={e => onUpdate('institution', e.target.value)} placeholder="MIT, Stanford..." />
            </div>
            <div className="form-group">
              <label className="form-label">Degree *</label>
              <input value={item.degree} onChange={e => onUpdate('degree', e.target.value)} placeholder="B.Tech Computer Science" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Start Year</label>
              <input value={item.startYear} onChange={e => onUpdate('startYear', e.target.value)} placeholder="2020" type="number" min="1990" max="2030" />
            </div>
            <div className="form-group">
              <label className="form-label">End Year</label>
              <input value={item.endYear} onChange={e => onUpdate('endYear', e.target.value)} placeholder="2024 or Present" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Grade / CGPA</label>
            <input value={item.grade} onChange={e => onUpdate('grade', e.target.value)} placeholder="3.8 / 4.0 or 9.2 CGPA" />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea value={item.description} onChange={e => onUpdate('description', e.target.value)} placeholder="Notable coursework, activities, thesis..." rows={2} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function EducationForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const education = activePortfolio?.education || [];

  const add = () => updateActivePortfolio({ education: [...education, EMPTY()] });

  const update = (id, field, val) => {
    updateActivePortfolio({ education: education.map(e => e.id === id ? { ...e, [field]: val } : e) });
  };

  const remove = (id) => updateActivePortfolio({ education: education.filter(e => e.id !== id) });

  return (
    <SectionWrapper
      icon={<GraduationCap size={18} />}
      title="Education"
      subtitle="Add your academic background"
      action={
        <button className="btn btn-primary btn-sm" onClick={add}>
          <Plus size={13} /> Add Education
        </button>
      }
    >
      {education.length === 0 ? (
        <div className="empty-state" style={{ padding: 40 }}>
          <GraduationCap size={40} />
          <h3>No education added</h3>
          <p>Add your academic qualifications to showcase your educational background.</p>
          <button className="btn btn-primary" onClick={add}><Plus size={14} /> Add Education</button>
        </div>
      ) : (
        <>
          {education.map((item, i) => (
            <EducationCard key={item.id} item={item} index={i}
              onUpdate={(f, v) => update(item.id, f, v)}
              onRemove={() => remove(item.id)}
            />
          ))}
          <button className="btn btn-secondary btn-sm" onClick={add} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={13} /> Add Another Education
          </button>
        </>
      )}
    </SectionWrapper>
  );
}
