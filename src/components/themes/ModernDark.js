import React from 'react';
import { Globe, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon, YoutubeIcon } from './SocialIcons';

const accent = (p) => p?.accentColor || '#6366f1';
const font = (p) => p?.font || 'Inter';

function SocialIcon({ type }) {
  const icons = { github: GithubIcon, linkedin: LinkedinIcon, twitter: TwitterIcon, instagram: InstagramIcon, youtube: YoutubeIcon, portfolio: Globe };
  const Icon = icons[type] || Globe;
  return <Icon size={16} />;
}

export default function ModernDark({ portfolio: p }) {
  const a = accent(p);
  const f = font(p);

  const s = {
    page: { fontFamily: f + ', sans-serif', background: '#0f0f13', color: '#f8f8ff', minHeight: '100vh', lineHeight: 1.6 },
    nav: { position: 'sticky', top: 0, background: 'rgba(15,15,19,0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #2d2d42', padding: '16px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100 },
    navLogo: { fontWeight: 800, fontSize: 18, color: a },
    navLinks: { display: 'flex', gap: 28, listStyle: 'none', margin: 0, padding: 0 },
    navLink: { color: '#a1a1cc', fontSize: 13, cursor: 'pointer', textDecoration: 'none' },
    hero: { padding: '100px 40px', maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 60 },
    heroText: { flex: 1 },
    greeting: { fontSize: 14, fontWeight: 600, color: a, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12, display: 'block' },
    name: { fontSize: 52, fontWeight: 900, lineHeight: 1.1, marginBottom: 12, background: `linear-gradient(135deg, #f8f8ff, ${a})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    title: { fontSize: 22, color: '#a1a1cc', marginBottom: 20, fontWeight: 400 },
    about: { fontSize: 15, color: '#8888aa', lineHeight: 1.8, marginBottom: 28, maxWidth: 520 },
    heroButtons: { display: 'flex', gap: 14, flexWrap: 'wrap' },
    btnPrimary: { padding: '12px 28px', background: a, color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer' },
    btnOutline: { padding: '12px 28px', background: 'transparent', color: a, border: `1px solid ${a}`, borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer' },
    heroImage: { width: 200, height: 200, borderRadius: '50%', border: `4px solid ${a}44`, objectFit: 'cover', flexShrink: 0 },
    heroImagePlaceholder: { width: 200, height: 200, borderRadius: '50%', background: `${a}18`, border: `4px solid ${a}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, flexShrink: 0 },
    socialRow: { display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 },
    socialLink: { width: 38, height: 38, borderRadius: 8, background: `${a}15`, color: a, display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: `1px solid ${a}30` },
    section: { padding: '72px 40px', maxWidth: 900, margin: '0 auto' },
    sectionDark: { padding: '72px 40px', background: '#1a1a24' },
    sectionInner: { maxWidth: 900, margin: '0 auto' },
    label: { fontSize: 12, fontWeight: 700, color: a, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8, display: 'block' },
    h2: { fontSize: 36, fontWeight: 800, marginBottom: 48, color: '#f8f8ff' },
    card: { background: '#1e1e2e', border: '1px solid #2d2d42', borderRadius: 16, padding: 24, marginBottom: 16 },
    cardTitle: { fontSize: 17, fontWeight: 700, color: '#f8f8ff', marginBottom: 4 },
    cardSub: { fontSize: 13, color: a, marginBottom: 8, fontWeight: 500 },
    cardMeta: { fontSize: 12, color: '#6b6b8d', marginBottom: 10 },
    cardText: { fontSize: 13, color: '#a1a1cc', lineHeight: 1.7 },
    tag: { display: 'inline-flex', padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: `${a}15`, color: a, border: `1px solid ${a}30`, marginRight: 6, marginBottom: 6 },
    skillGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 },
    skillCat: { background: '#1e1e2e', border: '1px solid #2d2d42', borderRadius: 12, padding: 16 },
    skillCatTitle: { fontSize: 12, fontWeight: 700, color: a, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
    skillTags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
    skillTag: { fontSize: 11, padding: '3px 8px', borderRadius: 100, background: `${a}15`, color: '#a1a1cc', border: '1px solid #2d2d42' },
    projectGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 },
    projectCard: { background: '#1e1e2e', border: '1px solid #2d2d42', borderRadius: 16, overflow: 'hidden' },
    projectImg: { width: '100%', height: 160, objectFit: 'cover', background: `${a}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    projectBody: { padding: 18 },
    projectLinks: { display: 'flex', gap: 10, marginTop: 12 },
    projectLink: { display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: a, textDecoration: 'none', background: `${a}12`, padding: '5px 12px', borderRadius: 6, border: `1px solid ${a}25` },
    contactGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 },
    contactItem: { display: 'flex', alignItems: 'center', gap: 12, background: '#1e1e2e', border: '1px solid #2d2d42', borderRadius: 12, padding: 16 },
    contactIcon: { width: 38, height: 38, borderRadius: 10, background: `${a}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: a, flexShrink: 0 },
    footer: { background: '#1a1a24', borderTop: '1px solid #2d2d42', padding: '28px 40px', textAlign: 'center', color: '#6b6b8d', fontSize: 13 },
  };

  const skills = p?.skills || {};
  const skillCats = [
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'languages', label: 'Languages' },
    { key: 'databases', label: 'Databases' },
    { key: 'frameworks', label: 'Frameworks' },
    { key: 'tools', label: 'Tools' },
  ].filter(c => (skills[c.key] || []).length > 0);

  const social = p?.social || {};
  const socialLinks = ['github', 'linkedin', 'twitter', 'instagram', 'youtube', 'portfolio'].filter(k => social[k]);

  const personal = p?.personal || {};
  const name = personal.fullName || 'Your Name';

  const sections = ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'achievements', 'contact'];

  return (
    <div style={s.page}>
      {/* Nav */}
      <nav style={s.nav}>
        <span style={s.navLogo}>{name.split(' ')[0]}<span style={{ color: '#f8f8ff' }}>.dev</span></span>
        <ul style={s.navLinks}>
          {sections.map(sec => <li key={sec}><a href={`#${sec}`} style={s.navLink}>{sec.charAt(0).toUpperCase() + sec.slice(1)}</a></li>)}
        </ul>
      </nav>

      {/* Hero */}
      <section id="hero" style={s.hero}>
        <div style={s.heroText}>
          <span style={s.greeting}>Hello, I'm</span>
          <h1 style={s.name}>{name}</h1>
          <p style={s.title}>{personal.title || 'Developer & Creator'}</p>
          {socialLinks.length > 0 && (
            <div style={s.socialRow}>
              {socialLinks.map(key => (
                <a key={key} href={social[key]} target="_blank" rel="noreferrer" style={s.socialLink}>
                  <SocialIcon type={key} />
                </a>
              ))}
            </div>
          )}
          <div style={s.heroButtons}>
            {personal.resume && <a href={personal.resume} style={s.btnPrimary} target="_blank" rel="noreferrer">Download Resume</a>}
            <a href="#contact" style={s.btnOutline}>Contact Me</a>
          </div>
        </div>
        {personal.profilePicture
          ? <img src={personal.profilePicture} alt={name} style={s.heroImage} />
          : <div style={s.heroImagePlaceholder}>{name[0] || '?'}</div>
        }
      </section>

      {/* About */}
      {personal.about && (
        <div style={{ background: '#1a1a24' }}>
          <section id="about" style={{ ...s.section, background: 'transparent', maxWidth: 900, margin: '0 auto' }}>
            <span style={s.label}>About Me</span>
            <h2 style={{ ...s.h2, marginBottom: 20 }}>Who I Am</h2>
            <p style={{ ...s.about, maxWidth: '100%', fontSize: 16, color: '#c5c5e8' }}>{personal.about}</p>
            {(personal.location || personal.email || personal.phone) && (
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginTop: 20 }}>
                {personal.location && <span style={{ color: '#a1a1cc', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={14} color={a} />{personal.location}</span>}
                {personal.email && <span style={{ color: '#a1a1cc', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}><Mail size={14} color={a} />{personal.email}</span>}
                {personal.phone && <span style={{ color: '#a1a1cc', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}><Phone size={14} color={a} />{personal.phone}</span>}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Skills */}
      {skillCats.length > 0 && (
        <section id="skills" style={s.section}>
          <span style={s.label}>What I Know</span>
          <h2 style={s.h2}>Skills & Expertise</h2>
          <div style={s.skillGrid}>
            {skillCats.map(cat => (
              <div key={cat.key} style={s.skillCat}>
                <div style={s.skillCatTitle}>{cat.label}</div>
                <div style={s.skillTags}>
                  {(skills[cat.key] || []).map(skill => <span key={skill} style={s.skillTag}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {(p?.experience || []).length > 0 && (
        <div style={{ background: '#1a1a24' }}>
          <section id="experience" style={{ ...s.section, background: 'transparent', maxWidth: 900, margin: '0 auto' }}>
            <span style={s.label}>Career</span>
            <h2 style={s.h2}>Work Experience</h2>
            {(p.experience || []).map(exp => (
              <div key={exp.id} style={s.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                  <div>
                    <div style={s.cardTitle}>{exp.position}</div>
                    <div style={s.cardSub}>{exp.company}</div>
                  </div>
                  <div style={s.cardMeta}>
                    {exp.startDate && `${exp.startDate} — ${exp.current ? 'Present' : exp.endDate || ''}`}
                  </div>
                </div>
                {exp.description && <p style={s.cardText}>{exp.description}</p>}
              </div>
            ))}
          </section>
        </div>
      )}

      {/* Projects */}
      {(p?.projects || []).length > 0 && (
        <section id="projects" style={s.section}>
          <span style={s.label}>Portfolio</span>
          <h2 style={s.h2}>Featured Projects</h2>
          <div style={s.projectGrid}>
            {(p.projects || []).map(proj => (
              <div key={proj.id} style={s.projectCard}>
                {proj.image
                  ? <img src={proj.image} alt={proj.name} style={{ ...s.projectImg, objectFit: 'cover' }} />
                  : <div style={{ ...s.projectImg, fontSize: 32, background: `${a}12` }}>🚀</div>
                }
                <div style={s.projectBody}>
                  <div style={s.cardTitle}>{proj.name}</div>
                  {proj.description && <p style={{ ...s.cardText, marginTop: 8 }}>{proj.description}</p>}
                  {(proj.technologies || []).length > 0 && (
                    <div style={{ marginTop: 10 }}>
                      {proj.technologies.slice(0, 5).map(t => <span key={t} style={s.tag}>{t}</span>)}
                    </div>
                  )}
                  <div style={s.projectLinks}>
                    {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" style={s.projectLink}><GithubIcon size={12} />GitHub</a>}
                    {proj.demo && <a href={proj.demo} target="_blank" rel="noreferrer" style={s.projectLink}><ExternalLink size={12} />Live Demo</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {(p?.education || []).length > 0 && (
        <div style={{ background: '#1a1a24' }}>
          <section id="education" style={{ ...s.section, background: 'transparent', maxWidth: 900, margin: '0 auto' }}>
            <span style={s.label}>Academic</span>
            <h2 style={s.h2}>Education</h2>
            {(p.education || []).map(edu => (
              <div key={edu.id} style={s.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <div style={s.cardTitle}>{edu.institution}</div>
                    <div style={s.cardSub}>{edu.degree}</div>
                    {edu.grade && <div style={s.cardMeta}>Grade: {edu.grade}</div>}
                  </div>
                  <div style={s.cardMeta}>{edu.startYear && `${edu.startYear} — ${edu.endYear || 'Present'}`}</div>
                </div>
                {edu.description && <p style={{ ...s.cardText, marginTop: 8 }}>{edu.description}</p>}
              </div>
            ))}
          </section>
        </div>
      )}

      {/* Certifications */}
      {(p?.certifications || []).length > 0 && (
        <section id="certifications" style={s.section}>
          <span style={s.label}>Credentials</span>
          <h2 style={s.h2}>Certifications</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
            {(p.certifications || []).map(cert => (
              <div key={cert.id} style={{ ...s.card, padding: 18 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>🏆</div>
                <div style={s.cardTitle}>{cert.name}</div>
                <div style={s.cardSub}>{cert.organization}</div>
                {cert.issueDate && <div style={s.cardMeta}>{cert.issueDate}</div>}
                {cert.credentialLink && <a href={cert.credentialLink} target="_blank" rel="noreferrer" style={{ ...s.projectLink, marginTop: 8, display: 'inline-flex' }}>View Credential <ExternalLink size={11} /></a>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {(p?.achievements || []).length > 0 && (
        <div style={{ background: '#1a1a24' }}>
          <section id="achievements" style={{ ...s.section, background: 'transparent', maxWidth: 900, margin: '0 auto' }}>
            <span style={s.label}>Recognition</span>
            <h2 style={s.h2}>Achievements</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
              {(p.achievements || []).map(ach => (
                <div key={ach.id} style={{ ...s.card, padding: 18 }}>
                  <span style={{ ...s.tag, marginBottom: 10, display: 'inline-block' }}>{ach.category}</span>
                  <div style={s.cardTitle}>{ach.title}</div>
                  {ach.organization && <div style={s.cardSub}>{ach.organization}</div>}
                  {ach.description && <p style={{ ...s.cardText, marginTop: 6 }}>{ach.description}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Contact */}
      <section id="contact" style={s.section}>
        <span style={s.label}>Get In Touch</span>
        <h2 style={s.h2}>Contact Me</h2>
        <div style={s.contactGrid}>
          {personal.email && (
            <div style={s.contactItem}>
              <div style={s.contactIcon}><Mail size={18} /></div>
              <div>
                <div style={{ fontSize: 11, color: '#6b6b8d', marginBottom: 2 }}>Email</div>
                <a href={`mailto:${personal.email}`} style={{ fontSize: 13, color: '#f8f8ff', textDecoration: 'none' }}>{personal.email}</a>
              </div>
            </div>
          )}
          {personal.phone && (
            <div style={s.contactItem}>
              <div style={s.contactIcon}><Phone size={18} /></div>
              <div>
                <div style={{ fontSize: 11, color: '#6b6b8d', marginBottom: 2 }}>Phone</div>
                <span style={{ fontSize: 13, color: '#f8f8ff' }}>{personal.phone}</span>
              </div>
            </div>
          )}
          {personal.location && (
            <div style={s.contactItem}>
              <div style={s.contactIcon}><MapPin size={18} /></div>
              <div>
                <div style={{ fontSize: 11, color: '#6b6b8d', marginBottom: 2 }}>Location</div>
                <span style={{ fontSize: 13, color: '#f8f8ff' }}>{personal.location}</span>
              </div>
            </div>
          )}
          {personal.website && (
            <div style={s.contactItem}>
              <div style={s.contactIcon}><Globe size={18} /></div>
              <div>
                <div style={{ fontSize: 11, color: '#6b6b8d', marginBottom: 2 }}>Website</div>
                <a href={personal.website} target="_blank" rel="noreferrer" style={{ fontSize: 13, color: a, textDecoration: 'none' }}>{personal.website.replace('https://', '')}</a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={s.footer}>
        <p>© {new Date().getFullYear()} {name}. Built with DevFolio.</p>
      </footer>
    </div>
  );
}
