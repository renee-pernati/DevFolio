import React from 'react';
import { Globe, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export default function Glassmorphism({ portfolio: p }) {
  const a = p?.accentColor || '#0ea5e9';
  const f = p?.font || 'Inter';
  const personal = p?.personal || {};
  const name = personal.fullName || 'Your Name';
  const skills = p?.skills || {};
  const social = p?.social || {};

  const glassCard = {
    background: 'rgba(255,255,255,0.05)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 20,
  };

  const allSkills = Object.values(skills).flat();

  return (
    <div style={{ fontFamily: f + ', sans-serif', background: '#0a0a1a', color: '#fff', minHeight: '100vh', lineHeight: 1.6, position: 'relative', overflow: 'hidden' }}>
      {/* Background orbs */}
      <div style={{ position: 'fixed', top: '-10%', left: '-10%', width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${a}30 0%, transparent 70%)`, pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', bottom: '-10%', right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, #6366f133 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'fixed', top: '40%', right: '20%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, #ec489933 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Nav */}
        <nav style={{ ...glassCard, position: 'sticky', top: 16, margin: '16px 40px', padding: '14px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: 100 }}>
          <span style={{ fontWeight: 800, fontSize: 18, background: `linear-gradient(90deg, ${a}, #6366f1)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {name.split(' ')[0]}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            {['About', 'Skills', 'Projects', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', padding: '6px 14px', borderRadius: 100, textDecoration: 'none', background: 'rgba(255,255,255,0.05)' }}>{l}</a>
            ))}
          </div>
        </nav>

        {/* Hero */}
        <section id="about" style={{ padding: '80px 40px', maxWidth: 1000, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 60 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 100, background: `${a}20`, border: `1px solid ${a}40`, fontSize: 12, color: a, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16 }}>
              Available for hire
            </div>
            <h1 style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.1, marginBottom: 14 }}>
              {name}<br />
              <span style={{ background: `linear-gradient(135deg, ${a}, #6366f1, #ec4899)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {personal.title || 'Developer'}
              </span>
            </h1>
            {personal.about && <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: 28, maxWidth: 480 }}>{personal.about}</p>}

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {['github','linkedin','twitter','portfolio'].filter(k => social[k]).map(k => {
                const icons = { github: <GithubIcon size={15} />, linkedin: <LinkedinIcon size={15} />, twitter: <TwitterIcon size={15} />, portfolio: <Globe size={15} /> };
                return (
                  <a key={k} href={social[k]} target="_blank" rel="noreferrer" style={{ ...glassCard, borderRadius: 100, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>
                    {icons[k]} {k.charAt(0).toUpperCase() + k.slice(1)}
                  </a>
                );
              })}
              {personal.email && (
                <a href={`mailto:${personal.email}`} style={{ padding: '10px 24px', background: `linear-gradient(135deg, ${a}, #6366f1)`, color: '#fff', border: 'none', borderRadius: 100, fontWeight: 600, fontSize: 13, cursor: 'pointer', textDecoration: 'none' }}>
                  Hire Me
                </a>
              )}
            </div>
          </div>

          {personal.profilePicture ? (
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{ width: 220, height: 220, borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', background: `linear-gradient(135deg, ${a}, #6366f1)`, padding: 3 }}>
                <img src={personal.profilePicture} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '28% 68% 68% 28% / 28% 28% 68% 68%' }} />
              </div>
            </div>
          ) : (
            <div style={{ width: 200, height: 200, borderRadius: '50%', background: `linear-gradient(135deg, ${a}30, #6366f130)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72, flexShrink: 0, border: `2px solid ${a}30` }}>
              {name[0] || '?'}
            </div>
          )}
        </section>

        {/* Skills */}
        {allSkills.length > 0 && (
          <section id="skills" style={{ padding: '60px 40px', maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Skills</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 28 }}>Technologies & tools I work with</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {allSkills.map(skill => (
                <span key={skill} style={{ ...glassCard, padding: '8px 18px', fontSize: 13, color: 'rgba(255,255,255,0.85)', borderRadius: 100 }}>{skill}</span>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {(p?.experience || []).length > 0 && (
          <section style={{ padding: '60px 40px', maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 28 }}>Experience</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {(p.experience || []).map(exp => (
                <div key={exp.id} style={{ ...glassCard, padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 700 }}>{exp.position}</div>
                      <div style={{ fontSize: 14, color: a, marginTop: 2 }}>{exp.company}</div>
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: 100, height: 'fit-content' }}>
                      {exp.startDate && `${exp.startDate} — ${exp.current ? 'Present' : exp.endDate || ''}`}
                    </div>
                  </div>
                  {exp.description && <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {(p?.projects || []).length > 0 && (
          <section id="projects" style={{ padding: '60px 40px', maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 28 }}>Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
              {(p.projects || []).map(proj => (
                <div key={proj.id} style={{ ...glassCard, padding: 0, overflow: 'hidden' }}>
                  {proj.image ? (
                    <img src={proj.image} alt={proj.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
                  ) : (
                    <div style={{ height: 120, background: `linear-gradient(135deg, ${a}20, #6366f120)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🚀</div>
                  )}
                  <div style={{ padding: 18 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{proj.name}</div>
                    {proj.description && <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 10 }}>{proj.description}</p>}
                    {(proj.technologies || []).length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                        {proj.technologies.slice(0, 4).map(t => (
                          <span key={t} style={{ fontSize: 10, padding: '2px 8px', borderRadius: 100, background: `${a}20`, color: a, border: `1px solid ${a}30` }}>{t}</span>
                        ))}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 8 }}>
                      {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}><GithubIcon size={11} />Code</a>}
                      {proj.demo && <a href={proj.demo} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: a, display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}><ExternalLink size={11} />Demo</a>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {(p?.education || []).length > 0 && (
          <section style={{ padding: '60px 40px', maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 28 }}>Education</h2>
            {(p.education || []).map(edu => (
              <div key={edu.id} style={{ ...glassCard, padding: 22, marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{edu.institution}</div>
                    <div style={{ fontSize: 13, color: a, marginTop: 3 }}>{edu.degree}</div>
                    {edu.grade && <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>GPA: {edu.grade}</div>}
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{edu.startYear} — {edu.endYear || 'Present'}</div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Certifications */}
        {(p?.certifications || []).length > 0 && (
          <section style={{ padding: '60px 40px', maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 28 }}>Certifications</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
              {(p.certifications || []).map(cert => (
                <div key={cert.id} style={{ ...glassCard, padding: 18 }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>🏆</div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{cert.name}</div>
                  <div style={{ fontSize: 11, color: a }}>{cert.organization}</div>
                  {cert.issueDate && <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{cert.issueDate}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {(p?.achievements || []).length > 0 && (
          <section style={{ padding: '60px 40px', maxWidth: 1000, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 28 }}>Achievements</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {(p.achievements || []).map(ach => (
                <div key={ach.id} style={{ ...glassCard, padding: 18 }}>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 100, background: `${a}20`, color: a, fontWeight: 700, display: 'inline-block', marginBottom: 8 }}>{ach.category}</span>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{ach.title}</div>
                  {ach.organization && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{ach.organization}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="contact" style={{ padding: '60px 40px 80px', maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Get In Touch</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 28 }}>Let's build something amazing together</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {personal.email && (
              <a href={`mailto:${personal.email}`} style={{ ...glassCard, padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#fff' }}>
                <Mail size={18} color={a} /> {personal.email}
              </a>
            )}
            {personal.phone && (
              <div style={{ ...glassCard, padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <Phone size={18} color={a} /> {personal.phone}
              </div>
            )}
            {personal.location && (
              <div style={{ ...glassCard, padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <MapPin size={18} color={a} /> {personal.location}
              </div>
            )}
          </div>
        </section>

        <footer style={{ textAlign: 'center', padding: '24px 40px', borderTop: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
          © {new Date().getFullYear()} {name} · Built with DevFolio
        </footer>
      </div>
    </div>
  );
}
