import React, { useState } from 'react';
import { Award, Plus, Trash2, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import SectionWrapper from '../SectionWrapper';

const EMPTY = () => ({ id: Date.now(), name: '', organization: '', issueDate: '', credentialLink: '' });

function CertCard({ item, index, onUpdate, onRemove }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: 12, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', cursor: 'pointer', background: 'var(--bg-card)' }} onClick={() => setExpanded(e => !e)}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name || `Certificate ${index + 1}`}</div>
          {item.organization && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.organization}</div>}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={e => { e.stopPropagation(); onRemove(); }}><Trash2 size={13} /></button>
          {expanded ? <ChevronUp size={15} color="var(--text-muted)" /> : <ChevronDown size={15} color="var(--text-muted)" />}
        </div>
      </div>
      {expanded && (
        <div style={{ padding: 14 }}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Certificate Name *</label>
              <input value={item.name} onChange={e => onUpdate('name', e.target.value)} placeholder="AWS Solutions Architect" />
            </div>
            <div className="form-group">
              <label className="form-label">Issuing Organization *</label>
              <input value={item.organization} onChange={e => onUpdate('organization', e.target.value)} placeholder="Amazon Web Services" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Issue Date</label>
              <input type="month" value={item.issueDate} onChange={e => onUpdate('issueDate', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label"><ExternalLink size={11} style={{ display: 'inline', marginRight: 4 }} />Credential Link</label>
              <input value={item.credentialLink} onChange={e => onUpdate('credentialLink', e.target.value)} placeholder="https://credential.url" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CertificationsForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const certs = activePortfolio?.certifications || [];

  const add = () => updateActivePortfolio({ certifications: [...certs, EMPTY()] });
  const update = (id, f, v) => updateActivePortfolio({ certifications: certs.map(c => c.id === id ? { ...c, [f]: v } : c) });
  const remove = (id) => updateActivePortfolio({ certifications: certs.filter(c => c.id !== id) });

  return (
    <SectionWrapper
      icon={<Award size={18} />}
      title="Certifications"
      subtitle={`${certs.length} certification${certs.length !== 1 ? 's' : ''} added`}
      action={<button className="btn btn-primary btn-sm" onClick={add}><Plus size={13} /> Add Certification</button>}
    >
      {certs.length === 0 ? (
        <div className="empty-state" style={{ padding: 40 }}>
          <Award size={40} />
          <h3>No certifications added</h3>
          <p>Add your professional certifications to boost credibility.</p>
          <button className="btn btn-primary" onClick={add}><Plus size={14} /> Add Certification</button>
        </div>
      ) : (
        <>
          {certs.map((c, i) => (
            <CertCard key={c.id} item={c} index={i} onUpdate={(f, v) => update(c.id, f, v)} onRemove={() => remove(c.id)} />
          ))}
          <button className="btn btn-secondary btn-sm" onClick={add} style={{ width: '100%', justifyContent: 'center' }}>
            <Plus size={13} /> Add Another
          </button>
        </>
      )}
    </SectionWrapper>
  );
}
