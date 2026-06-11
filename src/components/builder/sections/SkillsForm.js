import React, { useState } from 'react';
import { Zap, Plus, X, Wand2 } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { useToast } from '../../../context/ToastContext';
import { suggestSkills } from '../../../utils/aiHelpers';
import SectionWrapper from '../SectionWrapper';

const SKILL_CATS = [
  { key: 'frontend', label: 'Frontend', color: '#6366f1', placeholder: 'React, Vue, Angular...' },
  { key: 'backend', label: 'Backend', color: '#0ea5e9', placeholder: 'Node.js, Django, FastAPI...' },
  { key: 'languages', label: 'Languages', color: '#10b981', placeholder: 'JavaScript, Python, Go...' },
  { key: 'databases', label: 'Databases', color: '#f59e0b', placeholder: 'PostgreSQL, MongoDB, Redis...' },
  { key: 'frameworks', label: 'Frameworks', color: '#ec4899', placeholder: 'Next.js, Spring Boot...' },
  { key: 'tools', label: 'Tools & DevOps', color: '#8b5cf6', placeholder: 'Docker, Git, AWS...' },
];

function TagInput({ category, skills = [], onAdd, onRemove }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const val = input.trim();
    if (!val || skills.includes(val)) return;
    onAdd(val);
    setInput('');
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: category.color, flexShrink: 0 }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{category.label}</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 4 }}>({skills.length})</span>
      </div>

      {skills.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 10 }}>
          {skills.map((s, i) => (
            <span key={i} className="tag" style={{
              background: `${category.color}14`,
              color: category.color,
              borderColor: `${category.color}30`
            }}>
              {s}
              <span className="remove-btn" onClick={() => onRemove(s)}>×</span>
            </span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAdd())}
          placeholder={category.placeholder}
          style={{ flex: 1 }}
        />
        <button className="btn btn-secondary btn-sm" onClick={handleAdd}>
          <Plus size={13} />
        </button>
      </div>
    </div>
  );
}

export default function SkillsForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const { toast } = useToast();
  const skills = activePortfolio?.skills || {};

  const updateSkill = (cat, action, value) => {
    const current = skills[cat] || [];
    let updated;
    if (action === 'add') updated = [...current, value];
    else updated = current.filter(s => s !== value);
    updateActivePortfolio({ skills: { ...skills, [cat]: updated } });
  };

  const handleAISuggest = async () => {
    const title = activePortfolio?.personal?.title || '';
    if (!title) { toast.warning('Add your professional title first'); return; }
    const suggested = await suggestSkills(title);
    const updated = { ...skills };
    suggested.forEach(({ category, skill }) => {
      if (updated[category] && !updated[category].includes(skill)) {
        updated[category] = [...updated[category], skill];
      }
    });
    updateActivePortfolio({ skills: updated });
    toast.success('Skills suggested based on your role!');
  };

  const totalSkills = Object.values(skills).flat().length;

  return (
    <SectionWrapper
      icon={<Zap size={18} />}
      title="Skills"
      subtitle={`${totalSkills} skills added across ${SKILL_CATS.length} categories`}
      action={
        <button className="btn btn-secondary btn-sm" onClick={handleAISuggest}>
          <Wand2 size={12} /> AI Suggest
        </button>
      }
    >
      {SKILL_CATS.map(cat => (
        <TagInput
          key={cat.key}
          category={cat}
          skills={skills[cat.key] || []}
          onAdd={val => updateSkill(cat.key, 'add', val)}
          onRemove={val => updateSkill(cat.key, 'remove', val)}
        />
      ))}
    </SectionWrapper>
  );
}
