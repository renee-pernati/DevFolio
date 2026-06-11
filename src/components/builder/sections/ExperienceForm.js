import React, { useState } from 'react';
import { Briefcase, Plus, Trash2, ChevronDown, ChevronUp, Wand2 } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { useToast } from '../../../context/ToastContext';
import { generateProjectDesc } from '../../../utils/aiHelpers';
import SectionWrapper from '../SectionWrapper';

const EMPTY = () => ({ id: Date.now(), company: '', position: '', description: '', startDate: '', endDate: '', current: false });

function ExperienceCard({ item, index, onUpdate, onRemove, onAIDesc }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: 14, overflow: 'hidden' }}>
      <div
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', cursor: 'pointer', background: 'var(--bg-card)' }}
        onClick={() => setExpanded(e => !e)}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {item.company || `Experience ${index + 1}`}
          </div>
          {item.position && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{item.position}</div>}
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
              <label className="form-label">Company *</label>
              <input value={item.company} onChange={e => onUpdate('company', e.target.value)} placeholder="Google, Startup Inc..." />
            </div>
            <div className="form-group">
              <label className="form-label">Position *</label>
              <input value={item.position} onChange={e => onUpdate('position', e.target.value)} placeholder="Senior Engineer..." />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input type="month" value={item.startDate} onChange={e => onUpdate('startDate', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                type="month"
                value={item.endDate}
                onChange={e => onUpdate('endDate', e.target.value)}
                disabled={item.current}
                placeholder={item.current ? 'Present' : ''}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer' }}>
                <input type="checkbox" checked={item.current} onChange={e => onUpdate('current', e.target.checked)} style={{ width: 'auto' }} />
                Currently working here
              </label>
            </div>
          </div>
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <label className="form-label" style={{ margin: 0 }}>Description</label>
              <button className="btn btn-secondary btn-sm" onClick={() => onAIDesc(item)}>
                <Wand2 size={12} /> AI Generate
              </button>
            </div>
            <textarea
              value={item.description}
              onChange={e => onUpdate('description', e.target.value)}
              placeholder="Describe your responsibilities, achievements, and impact..."
              rows={4}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExperienceForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const { toast } = useToast();
  const experience = activePortfolio?.experience || [];

  const add = () => updateActivePortfolio({ experience: [...experience, EMPTY()] });

  const update = (id, field, val) => {
    updateActivePortfolio({ experience: experience.map(e => e.id === id ? { ...e, [field]: val } : e) });
  };

  const remove = (id) => updateActivePortfolio({ experience: experience.filter(e => e.id !== id) });

  const handleAIDesc = async (item) => {
    const desc = await generateProjectDesc(item.position, item.company);
    update(item.id, 'description', desc);
    toast.success('Description generated!');
  };

  return (
    <SectionWrapper
      icon={<Briefcase size={18} />}
      title="Work Experience"
      subtitle="Showcase your professional journey"
      action={
        <button className="btn btn-primary btn-sm" onClick={add}>
          <Plus size={13} /> Add Experience
        </button>
      }
    >
      {experience.length === 0 ? (
        <div className="empty-state" style={{ padding: 40 }}>
          <Briefcase size={40} />
          <h3>No experience added</h3>
          <p>Add your work history to show employers your professional background.</p>
          <button className="btn btn-primary" onClick={add}><Plus size={14} /> Add Experience</button>
        </div>
      ) : (
        <>
          {experience.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i}
              onUpdate={(f, v) => update(item.id, f, v)}
              onRemove={() => remove(item.id)}
              onAIDesc={handleAIDesc}
            />
          ))}
          <button className="btn btn-secondary btn-sm" onClick={add} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={13} /> Add Another Experience
          </button>
        </>
      )}
    </SectionWrapper>
  );
}
