import React from 'react';
import { ExternalLink, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

// ═══════════════════════════════════════════════
// MINIMAL WHITE THEME
// ═══════════════════════════════════════════════
export function MinimalWhite({ portfolio: p }) {
  const a = p?.accentColor || '#1e293b';
  const f = p?.font || 'Inter';
  const personal = p?.personal || {};
  const name = personal.fullName || 'Your Name';
  const skills = p?.skills || {};
  const social = p?.social || {};
  const allSkills = Object.values(skills).flat();

  const ss = {
    page: { fontFamily: f + ', sans-serif', background: '#ffffff', color: '#0f172a', minHeight: '100vh', lineHeight: 1.6 },
    nav: { padding: '20px 60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9' },
    logo: { fontWeight: 900, fontSize: 20, color: '#0f172a', letterSpacing: -0.5 },
    navLinks: { display: 'flex', gap: 32 },
    navLink: { fontSize: 13, color: '#64748b', textDecoration: 'none', fontWeight: 500 },
    hero: { padding: '80px 60px', maxWidth: 720, borderBottom: '1px solid #f1f5f9' },
    label: { fontSize: 12, color: '#94a3b8', fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12, display: 'block' },
    h1: { fontSize: 56, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, marginBottom: 14, color: '#0f172a' },
    accent: { color: a },
    subtitle: { fontSize: 18, color: '#64748b', marginBottom: 24, fontWeight: 400 },
    about: { fontSize: 16, color: '#475569', lineHeight: 1.8, maxWidth: 560, marginBottom: 28 },
    btn: { padding: '12px 28px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, fontSize: 14, cursor: 'pointer', marginRight: 12 },
    btnOut: { padding: '12px 28px', background: 'transparent', color: '#0f172a', border: '2px solid #0f172a', borderRadius: 6, fontWeight: 600, fontSize: 14, cursor: 'pointer' },
    section: { padding: '72px 60px', borderBottom: '1px solid #f1f5f9' },
    h2: { fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: -1, color: '#0f172a' },
    h2sub: { fontSize: 14, color: '#94a3b8', marginBottom: 36 },
    card: { borderBottom: '1px solid #f1f5f9', padding: '28px 0', display: 'grid', gridTemplateColumns: '160px 1fr', gap: 20 },
    cardDate: { fontSize: 12, color: '#94a3b8', fontWeight: 500 },
    cardTitle: { fontSize: 16, fontWeight: 700, color: '#0f172a', marginBottom: 3 },
    cardSub: { fontSize: 13, color: a, fontWeight: 600, marginBottom: 8 },
    cardText: { fontSize: 14, color: '#64748b', lineHeight: 1.7 },
    tag: { display: 'inline-block', padding: '4px 12px', borderRadius: 4, fontSize: 12, fontWeight: 500, background: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0', marginRight: 6, marginBottom: 6 },
    projGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 },
    projCard: { border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' },
  };

  return (
    <div style={ss.page}>
      <nav style={ss.nav}>
        <span style={ss.logo}>{name}</span>
        <div style={ss.navLinks}>
          {['About', 'Work', 'Projects', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={ss.navLink}>{l}</a>
          ))}
        </div>
      </nav>

      <section id="about" style={ss.hero}>
        {personal.profilePicture && <img src={personal.profilePicture} alt={name} style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', marginBottom: 20, border: `2px solid ${a}` }} />}
        <span style={ss.label}>{personal.location}</span>
        <h1 style={ss.h1}>{name}<span style={ss.accent}>.</span></h1>
        <p style={ss.subtitle}>{personal.title || 'Developer & Creator'}</p>
        {personal.about && <p style={ss.about}>{personal.about}</p>}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
          {['github','linkedin','twitter'].filter(k => social[k]).map(k => {
            const icons = { github: <GithubIcon size={16} />, linkedin: <LinkedinIcon size={16} />, twitter: <TwitterIcon size={16} /> };
            return (
              <a key={k} href={social[k]} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#64748b', textDecoration: 'none', fontWeight: 500 }}>
                {icons[k]} {k.charAt(0).toUpperCase() + k.slice(1)}
              </a>
            );
          })}
        </div>
        <button style={ss.btn}>Download Resume</button>
        <a href="#contact" style={{ ...ss.btnOut, display: 'inline-block', textDecoration: 'none' }}>Contact</a>
      </section>

      {allSkills.length > 0 && (
        <section id="skills" style={ss.section}>
          <h2 style={ss.h2}>Skills</h2>
          <p style={ss.h2sub}>Technologies I work with daily</p>
          <div>{allSkills.map(s => <span key={s} style={ss.tag}>{s}</span>)}</div>
        </section>
      )}

      {(p?.experience || []).length > 0 && (
        <section id="work" style={ss.section}>
          <h2 style={ss.h2}>Experience</h2>
          <p style={ss.h2sub}>Where I've worked</p>
          {(p.experience || []).map(exp => (
            <div key={exp.id} style={ss.card}>
              <div style={ss.cardDate}>{exp.startDate && `${exp.startDate.slice(0,4)} — ${exp.current ? 'Now' : (exp.endDate || '').slice(0,4) || ''}`}</div>
              <div>
                <div style={ss.cardTitle}>{exp.position}</div>
                <div style={ss.cardSub}>{exp.company}</div>
                {exp.description && <p style={ss.cardText}>{exp.description}</p>}
              </div>
            </div>
          ))}
        </section>
      )}

      {(p?.projects || []).length > 0 && (
        <section id="projects" style={ss.section}>
          <h2 style={ss.h2}>Projects</h2>
          <p style={ss.h2sub}>Things I've built</p>
          <div style={ss.projGrid}>
            {(p.projects || []).map(proj => (
              <div key={proj.id} style={ss.projCard}>
                {proj.image ? <img src={proj.image} alt={proj.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} /> : <div style={{ height: 120, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>📁</div>}
                <div style={{ padding: 20 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{proj.name}</div>
                  {proj.description && <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, marginBottom: 10 }}>{proj.description}</p>}
                  {(proj.technologies || []).length > 0 && <div style={{ marginBottom: 10 }}>{proj.technologies.slice(0,4).map(t => <span key={t} style={ss.tag}>{t}</span>)}</div>}
                  <div style={{ display: 'flex', gap: 12 }}>
                    {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: '#64748b', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}><GithubIcon size={12} />GitHub</a>}
                    {proj.demo && <a href={proj.demo} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: a, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}><ExternalLink size={12} />Live</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(p?.education || []).length > 0 && (
        <section style={ss.section}>
          <h2 style={ss.h2}>Education</h2>
          {(p.education || []).map(edu => (
            <div key={edu.id} style={ss.card}>
              <div style={ss.cardDate}>{edu.startYear && `${edu.startYear} — ${edu.endYear || 'Present'}`}</div>
              <div>
                <div style={ss.cardTitle}>{edu.institution}</div>
                <div style={ss.cardSub}>{edu.degree}</div>
                {edu.grade && <div style={{ fontSize: 12, color: '#94a3b8' }}>GPA: {edu.grade}</div>}
              </div>
            </div>
          ))}
        </section>
      )}

      {(p?.certifications || []).length > 0 && (
        <section style={ss.section}>
          <h2 style={ss.h2}>Certifications</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginTop: 24 }}>
            {(p.certifications || []).map(cert => (
              <div key={cert.id} style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{cert.name}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{cert.organization}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="contact" style={ss.section}>
        <h2 style={ss.h2}>Get In Touch</h2>
        <p style={ss.h2sub}>Currently available for new projects</p>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {personal.email && <a href={`mailto:${personal.email}`} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#0f172a', fontWeight: 500, textDecoration: 'none' }}><Mail size={16} color={a} />{personal.email}</a>}
          {personal.phone && <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#0f172a' }}><Phone size={16} color={a} />{personal.phone}</span>}
          {personal.location && <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#0f172a' }}><MapPin size={16} color={a} />{personal.location}</span>}
        </div>
      </section>

      <footer style={{ padding: '24px 60px', color: '#94a3b8', fontSize: 13, display: 'flex', justifyContent: 'space-between' }}>
        <span>© {new Date().getFullYear()} {name}</span>
        <span>Built with DevFolio</span>
      </footer>
    </div>
  );
}

export default MinimalWhite;
