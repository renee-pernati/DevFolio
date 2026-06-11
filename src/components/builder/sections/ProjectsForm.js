import React, { useState, useRef } from 'react';
import { Rocket, Plus, Trash2, ChevronDown, ChevronUp, ExternalLink, Image, Wand2, X } from 'lucide-react';
import { GithubIcon } from '../../themes/SocialIcons';
import { usePortfolio } from '../../../context/PortfolioContext';
import { useToast } from '../../../context/ToastContext';
import { generateProjectDesc } from '../../../utils/aiHelpers';
import SectionWrapper from '../SectionWrapper';

const EMPTY = () => ({ id: Date.now(), name: '', description: '', technologies: [], github: '', demo: '', image: '' });

function TechTag({ tech, onRemove }) {
  return (
    <span className="tag" style={{ fontSize: 11 }}>
      {tech}
      <span className="remove-btn" onClick={onRemove}>×</span>
    </span>
  );
}

function ProjectCard({ item, index, onUpdate, onRemove, onAIDesc }) {
  const [expanded, setExpanded] = useState(true);
  const [techInput, setTechInput] = useState('');
  const imgRef = useRef();

  const addTech = () => {
    const val = techInput.trim();
    if (!val || (item.technologies || []).includes(val)) return;
    onUpdate('technologies', [...(item.technologies || []), val]);
    setTechInput('');
  };

  const removeTech = (t) => onUpdate('technologies', item.technologies.filter(x => x !== t));

  const handleImg = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = ev => onUpdate('image', ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: 14, overflow: 'hidden' }}>
      <div
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', cursor: 'pointer', background: 'var(--bg-card)' }}
        onClick={() => setExpanded(e => !e)}
      >
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
          {item.image
            ? <img src={item.image} alt="" style={{ width: 32, height: 32, borderRadius: 6, objectFit: 'cover', flexShrink: 0 }} />
            : <div style={{ width: 32, height: 32, borderRadius: 6, background: 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Rocket size={14} color="var(--primary)" /></div>
          }
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {item.name || `Project ${index + 1}`}
            </div>
            {item.technologies?.length > 0 && (
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{item.technologies.slice(0, 3).join(', ')}{item.technologies.length > 3 ? '...' : ''}</div>
            )}
          </div>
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
              <label className="form-label">Project Name *</label>
              <input value={item.name} onChange={e => onUpdate('name', e.target.value)} placeholder="My Awesome App" />
            </div>
            <div className="form-group">
              <label className="form-label">Project Image</label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {item.image
                  ? <img src={item.image} alt="" style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }} />
                  : null
                }
                <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => imgRef.current.click()}>
                  <Image size={13} /> {item.image ? 'Change' : 'Upload Image'}
                </button>
                {item.image && <button className="btn-icon" onClick={() => onUpdate('image', '')} style={{ color: 'var(--danger)' }}><X size={14} /></button>}
              </div>
              <input ref={imgRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImg} />
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <label className="form-label" style={{ margin: 0 }}>Description *</label>
              <button className="btn btn-secondary btn-sm" onClick={() => onAIDesc(item)}>
                <Wand2 size={12} /> AI Generate
              </button>
            </div>
            <textarea value={item.description} onChange={e => onUpdate('description', e.target.value)} placeholder="Describe what the project does, your role, and key features..." rows={3} />
          </div>

          <div className="form-group">
            <label className="form-label">Technologies Used</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
              {(item.technologies || []).map(t => (
                <TechTag key={t} tech={t} onRemove={() => removeTech(t)} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={techInput} onChange={e => setTechInput(e.target.value)} placeholder="React, Node.js, PostgreSQL..." onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTech())} style={{ flex: 1 }} />
              <button className="btn btn-secondary btn-sm" onClick={addTech}><Plus size={13} /></button>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label"><GithubIcon size={12} style={{ display: "inline", marginRight: 4 }} />GitHub Link</label>
              <input value={item.github} onChange={e => onUpdate('github', e.target.value)} placeholder="https://github.com/..." />
            </div>
            <div className="form-group">
              <label className="form-label"><ExternalLink size={12} style={{ display: 'inline', marginRight: 4 }} />Live Demo</label>
              <input value={item.demo} onChange={e => onUpdate('demo', e.target.value)} placeholder="https://myapp.com" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const { toast } = useToast();
  const projects = activePortfolio?.projects || [];

  const add = () => updateActivePortfolio({ projects: [...projects, EMPTY()] });
  const update = (id, field, val) => updateActivePortfolio({ projects: projects.map(p => p.id === id ? { ...p, [field]: val } : p) });
  const remove = (id) => updateActivePortfolio({ projects: projects.filter(p => p.id !== id) });

  const handleAIDesc = async (item) => {
    const desc = await generateProjectDesc(item.name, '', item.technologies || []);
    update(item.id, 'description', desc);
    toast.success('Description generated!');
  };

  return (
    <SectionWrapper
      icon={<Rocket size={18} />}
      title="Projects"
      subtitle={`${projects.length} project${projects.length !== 1 ? 's' : ''} added`}
      action={<button className="btn btn-primary btn-sm" onClick={add}><Plus size={13} /> Add Project</button>}
    >
      {projects.length === 0 ? (
        <div className="empty-state" style={{ padding: 40 }}>
          <Rocket size={40} />
          <h3>No projects added</h3>
          <p>Showcase your best work. Projects are often the most viewed section.</p>
          <button className="btn btn-primary" onClick={add}><Plus size={14} /> Add First Project</button>
        </div>
      ) : (
        <>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} item={p} index={i}
              onUpdate={(f, v) => update(p.id, f, v)}
              onRemove={() => remove(p.id)}
              onAIDesc={handleAIDesc}
            />
          ))}
          <button className="btn btn-secondary btn-sm" onClick={add} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={13} /> Add Another Project
          </button>
        </>
      )}
    </SectionWrapper>
  );
}
