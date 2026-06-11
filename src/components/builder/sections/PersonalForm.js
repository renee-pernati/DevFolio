import React, { useRef } from 'react';
import { User, MapPin, Mail, Phone, Globe, Upload, Wand2, Camera } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { useToast } from '../../../context/ToastContext';
import { generateBio } from '../../../utils/aiHelpers';
import SectionWrapper from '../SectionWrapper';

export default function PersonalForm() {
  const { activePortfolio, updateActivePortfolio } = usePortfolio();
  const { toast } = useToast();
  const imgRef = useRef();
  const personal = activePortfolio?.personal || {};

  const update = (field, value) => {
    updateActivePortfolio({ personal: { ...personal, [field]: value } });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast.error('Image must be under 2MB'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => update('profilePicture', ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleAIBio = async () => {
    const skills = activePortfolio?.skills || {};
    const allSkills = Object.values(skills).flat();
    const bio = await generateBio(personal.fullName, personal.title, allSkills);
    update('about', bio);
    toast.success('Bio generated!');
  };

  return (
    <SectionWrapper icon={<User size={18} />} title="Personal Information" subtitle="Your basic info shown on the portfolio">
      {/* Profile picture */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24, padding: 20, background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
        <div
          style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--bg-hover)', border: '2px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', flexShrink: 0, transition: 'var(--transition)' }}
          onClick={() => imgRef.current.click()}
        >
          {personal.profilePicture
            ? <img src={personal.profilePicture} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <Camera size={24} color="var(--text-muted)" />
          }
        </div>
        <div>
          <button className="btn btn-secondary btn-sm" onClick={() => imgRef.current.click()}>
            <Upload size={13} /> Upload Photo
          </button>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>JPG, PNG — max 2MB</p>
          {personal.profilePicture && (
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 4, fontSize: 11, color: 'var(--danger)', padding: '2px 8px' }} onClick={() => update('profilePicture', '')}>
              Remove
            </button>
          )}
        </div>
        <input ref={imgRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input value={personal.fullName || ''} onChange={e => update('fullName', e.target.value)} placeholder="John Doe" />
        </div>
        <div className="form-group">
          <label className="form-label">Professional Title *</label>
          <input value={personal.title || ''} onChange={e => update('title', e.target.value)} placeholder="Full Stack Developer" />
        </div>
      </div>

      <div className="form-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <label className="form-label" style={{ margin: 0 }}>About Me *</label>
          <button className="btn btn-secondary btn-sm" onClick={handleAIBio}>
            <Wand2 size={12} /> AI Generate
          </button>
        </div>
        <textarea
          value={personal.about || ''}
          onChange={e => update('about', e.target.value)}
          placeholder="Write a compelling summary about yourself, your passion for coding, and what makes you unique..."
          rows={5}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{(personal.about || '').length} chars</span>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label"><MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />Location</label>
          <input value={personal.location || ''} onChange={e => update('location', e.target.value)} placeholder="San Francisco, CA" />
        </div>
        <div className="form-group">
          <label className="form-label"><Mail size={12} style={{ display: 'inline', marginRight: 4 }} />Email *</label>
          <input type="email" value={personal.email || ''} onChange={e => update('email', e.target.value)} placeholder="john@example.com" />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label"><Phone size={12} style={{ display: 'inline', marginRight: 4 }} />Phone Number</label>
          <input value={personal.phone || ''} onChange={e => update('phone', e.target.value)} placeholder="+1 (555) 000-0000" />
        </div>
        <div className="form-group">
          <label className="form-label"><Globe size={12} style={{ display: 'inline', marginRight: 4 }} />Personal Website</label>
          <input value={personal.website || ''} onChange={e => update('website', e.target.value)} placeholder="https://johndoe.dev" />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Resume / CV Link</label>
        <input value={personal.resume || ''} onChange={e => update('resume', e.target.value)} placeholder="Link to your resume (Google Drive, Dropbox, etc.)" />
      </div>
    </SectionWrapper>
  );
}
