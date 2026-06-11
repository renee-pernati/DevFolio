import React from 'react';
import { ExternalLink, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export default function GradientPortfolio({ portfolio: p }) {
  const a = p?.accentColor || '#f59e0b';
  const f = p?.font || 'Inter';
  const personal = p?.personal || {};
  const name = personal.fullName || 'Your Name';
  const skills = p?.skills || {};
  const social = p?.social || {};
  const allSkills = Object.values(skills).flat();

  const grad1 = `linear-gradient(135deg, #0f0c29, #302b63, #24243e)`;
  const grad2 = `linear-gradient(135deg, ${a}22, #6366f122)`;
  const glowStyle = { boxShadow: `0 0 40px ${a}30` };

  return (
    <div style={{ fontFamily: f + ', sans-serif', background: '#0f0c29', color: '#fff', minHeight: '100vh', lineHeight: 1.6 }}>
      {/* Nav */}
      <nav style={{ padding: '18px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)', position: 'sticky', top: 0, background: 'rgba(15,12,41,0.9)', backdropFilter: 'blur(12px)', zIndex: 100 }}>
        <span style={{ fontWeight: 900, fontSize: 20, background: `linear-gradient(90deg, ${a}, #ff6b6b)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{name.split(' ')[0]}</span>
        <div style={{ display: 'flex', gap: 28 }}>
          {['About', 'Skills', 'Projects', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}>{l}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section id="about" style={{ position: 'relative', padding: '100px 48px 80px', overflow: 'hidden' }}>
        {/* Gradient blobs */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${a}25 0%, transparent 70%)`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, #6366f120 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 60, position: 'relative' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 100, border: `1px solid ${a}40`, background: `${a}10`, fontSize: 12, color: a, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: a, display: 'inline-block', animation: 'pulse 2s infinite' }} />
              Open to Work
            </div>

            <h1 style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.05, marginBottom: 16, letterSpacing: -2 }}>
              Hi, I'm<br />
              <span style={{ background: `linear-gradient(135deg, ${a}, #ff6b6b, #6366f1)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {name}
              </span>
            </h1>

            <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.6)', marginBottom: 16, fontWeight: 400 }}>{personal.title || 'Developer & Creator'}</p>

            {personal.about && <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: 500, marginBottom: 32 }}>{personal.about}</p>}

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 20 }}>
              {['github','linkedin','twitter'].filter(k => social[k]).map(k => {
                const icons = { github: <GithubIcon size={15}/>, linkedin: <LinkedinIcon size={15}/>, twitter: <TwitterIcon size={15}/> };
                return (
                  <a key={k} href={social[k]} target="_blank" rel="noreferrer" style={{ padding: '8px 18px', borderRadius: 100, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, textDecoration: 'none' }}>
                    {icons[k]}
                  </a>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 14 }}>
              <a href="#projects" style={{ padding: '13px 32px', background: `linear-gradient(135deg, ${a}, #ff6b6b)`, color: '#fff', borderRadius: 8, fontWeight: 700, fontSize: 14, textDecoration: 'none', ...glowStyle }}>View Work</a>
              <a href="#contact" style={{ padding: '13px 32px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', borderRadius: 8, fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>Contact</a>
            </div>
          </div>

          {personal.profilePicture ? (
            <div style={{ flexShrink: 0, position: 'relative' }}>
              <div style={{ width: 240, height: 240, borderRadius: '50%', padding: 3, background: `linear-gradient(135deg, ${a}, #6366f1)`, ...glowStyle }}>
                <img src={personal.profilePicture} alt={name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
            </div>
          ) : (
            <div style={{ width: 200, height: 200, borderRadius: '50%', background: `linear-gradient(135deg, ${a}25, #6366f125)`, border: `2px solid ${a}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72, flexShrink: 0 }}>
              {name[0] || '?'}
            </div>
          )}
        </div>
      </section>

      {/* Skills */}
      {allSkills.length > 0 && (
        <section id="skills" style={{ padding: '72px 48px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 8, letterSpacing: -1 }}>Skills</h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 28, fontSize: 14 }}>Tools & technologies in my arsenal</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {allSkills.map((sk, i) => (
                <span key={sk} style={{ padding: '7px 18px', borderRadius: 100, fontSize: 13, fontWeight: 500, background: i % 3 === 0 ? `${a}18` : i % 3 === 1 ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.06)', color: i % 3 === 0 ? a : i % 3 === 1 ? '#a5b4fc' : 'rgba(255,255,255,0.7)', border: `1px solid ${i % 3 === 0 ? a + '40' : i % 3 === 1 ? '#6366f140' : 'rgba(255,255,255,0.1)'}` }}>
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {(p?.experience || []).length > 0 && (
        <section style={{ padding: '72px 48px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 28, letterSpacing: -1 }}>Experience</h2>
            {(p.experience || []).map(exp => (
              <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, padding: '24px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{exp.position}</div>
                    <div style={{ fontSize: 14, color: a, fontWeight: 600 }}>{exp.company}</div>
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.04)', padding: '4px 12px', borderRadius: 100 }}>
                    {exp.startDate && `${exp.startDate} — ${exp.current ? 'Present' : exp.endDate || ''}`}
                  </div>
                </div>
                {exp.description && <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginTop: 10 }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {(p?.projects || []).length > 0 && (
        <section id="projects" style={{ padding: '72px 48px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 8, letterSpacing: -1 }}>Projects</h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 32, fontSize: 14 }}>Things I've built</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 20 }}>
              {(p.projects || []).map((proj, i) => (
                <div key={proj.id} style={{ background: i % 2 === 0 ? `${a}08` : 'rgba(99,102,241,0.06)', border: `1px solid ${i % 2 === 0 ? a + '20' : 'rgba(99,102,241,0.2)'}`, borderRadius: 16, overflow: 'hidden', transition: 'transform 0.2s' }}>
                  {proj.image ? <img src={proj.image} alt={proj.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} /> : <div style={{ height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, background: i % 2 === 0 ? `${a}12` : 'rgba(99,102,241,0.1)' }}>🚀</div>}
                  <div style={{ padding: 18 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{proj.name}</div>
                    {proj.description && <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 10 }}>{proj.description}</p>}
                    {(proj.technologies || []).length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
                        {proj.technologies.slice(0, 4).map(t => <span key={t} style={{ fontSize: 10, padding: '2px 8px', borderRadius: 100, background: `${a}15`, color: a, border: `1px solid ${a}25` }}>{t}</span>)}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 10 }}>
                      {proj.github && <a href={proj.github} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}><GithubIcon size={11} /> Code</a>}
                      {proj.demo && <a href={proj.demo} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: a, display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}><ExternalLink size={11} /> Live</a>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education */}
      {(p?.education || []).length > 0 && (
        <section style={{ padding: '72px 48px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 28, letterSpacing: -1 }}>Education</h2>
            {(p.education || []).map(edu => (
              <div key={edu.id} style={{ padding: '22px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{edu.institution}</div>
                    <div style={{ fontSize: 13, color: a, marginTop: 3 }}>{edu.degree}</div>
                    {edu.grade && <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 3 }}>GPA: {edu.grade}</div>}
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{edu.startYear} — {edu.endYear || 'Present'}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {(p?.certifications || []).length > 0 && (
        <section style={{ padding: '72px 48px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 28, letterSpacing: -1 }}>Certifications</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {(p.certifications || []).map(cert => (
                <div key={cert.id} style={{ padding: 18, background: `${a}08`, border: `1px solid ${a}20`, borderRadius: 12 }}>
                  <div style={{ fontSize: 24, marginBottom: 10 }}>🏆</div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{cert.name}</div>
                  <div style={{ fontSize: 11, color: a }}>{cert.organization}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Achievements */}
      {(p?.achievements || []).length > 0 && (
        <section style={{ padding: '72px 48px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 28, letterSpacing: -1 }}>Achievements</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
              {(p.achievements || []).map(ach => (
                <div key={ach.id} style={{ padding: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12 }}>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 100, background: `${a}20`, color: a, fontWeight: 700, display: 'inline-block', marginBottom: 10 }}>{ach.category}</span>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{ach.title}</div>
                  {ach.organization && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{ach.organization}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" style={{ padding: '72px 48px 90px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, marginBottom: 8, letterSpacing: -1 }}>Let's Connect</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 32, fontSize: 14 }}>Ready to bring your ideas to life</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {personal.email && (
              <a href={`mailto:${personal.email}`} style={{ padding: '14px 28px', background: `linear-gradient(135deg, ${a}, #ff6b6b)`, color: '#fff', borderRadius: 10, fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, ...glowStyle }}>
                <Mail size={16} /> {personal.email}
              </a>
            )}
            {personal.phone && <div style={{ padding: '14px 24px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}><Phone size={16} color={a} /> {personal.phone}</div>}
            {personal.location && <div style={{ padding: '14px 24px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}><MapPin size={16} color={a} /> {personal.location}</div>}
          </div>
        </div>
      </section>

      <footer style={{ padding: '24px 48px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
        <span>© {new Date().getFullYear()} {name}</span>
        <span>Built with DevFolio</span>
      </footer>
    </div>
  );
}
