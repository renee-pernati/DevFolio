import React from 'react';
import { ExternalLink, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export default function CreativeDesigner({ portfolio: p }) {
  const a = p?.accentColor || '#ec4899';
  const f = p?.font || 'Space Grotesk';
  const personal = p?.personal || {};
  const name = personal.fullName || 'Your Name';
  const skills = p?.skills || {};
  const social = p?.social || {};
  const allSkills = Object.values(skills).flat();

  return (
    <div style={{ fontFamily: f + ', sans-serif', background: '#fdf4ff', color: '#1a0a2e', minHeight: '100vh', lineHeight: 1.6 }}>
      {/* Nav */}
      <nav style={{ padding: '20px 52px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 900, fontSize: 22, color: '#1a0a2e' }}>{name.split(' ')[0]}<span style={{ color: a }}>.</span></span>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Work', 'About', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 13, color: '#64748b', textDecoration: 'none', fontWeight: 500, padding: '6px 14px', borderRadius: 100, background: 'rgba(0,0,0,0.04)' }}>{l}</a>
          ))}
          <a href="#contact" style={{ fontSize: 13, color: '#fff', textDecoration: 'none', fontWeight: 600, padding: '6px 16px', borderRadius: 100, background: a }}>Hire Me ↗</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="about" style={{ padding: '60px 52px 80px', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative elements */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 400, height: 400, borderRadius: '50%', background: `${a}15`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: '60%', width: 200, height: 200, borderRadius: '50%', background: '#6366f112', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative' }}>
          {/* Status pill */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 100, background: `${a}12`, border: `1px solid ${a}30`, fontSize: 12, color: a, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: a, display: 'inline-block' }} />
            Available for freelance
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 40, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <h1 style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.05, marginBottom: 16, letterSpacing: -2 }}>
                I'm {name.split(' ')[0]},<br />
                <span style={{ color: a }}>{personal.title || 'a Developer'}</span>
              </h1>
              {personal.about && (
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.8, maxWidth: 480, marginBottom: 28 }}>{personal.about}</p>
              )}

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
                {['github','linkedin','twitter'].filter(k => social[k]).map(k => {
                  const icons = { github: <GithubIcon size={15}/>, linkedin: <LinkedinIcon size={15}/>, twitter: <TwitterIcon size={15}/> };
                  return (
                    <a key={k} href={social[k]} target="_blank" rel="noreferrer" style={{ width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.06)', color: '#1a0a2e', textDecoration: 'none' }}>
                      {icons[k]}
                    </a>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                {personal.resume && <a href={personal.resume} target="_blank" rel="noreferrer" style={{ padding: '12px 28px', background: a, color: '#fff', borderRadius: 100, fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>Resume <ArrowUpRight size={14} /></a>}
                <a href="#contact" style={{ padding: '12px 28px', background: 'rgba(0,0,0,0.06)', color: '#1a0a2e', borderRadius: 100, fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>Contact</a>
              </div>
            </div>

            {personal.profilePicture && (
              <div style={{ flexShrink: 0 }}>
                <div style={{ width: 240, height: 280, borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%', overflow: 'hidden', border: `4px solid ${a}`, boxShadow: `8px 8px 0px ${a}40` }}>
                  <img src={personal.profilePicture} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            )}
          </div>

          {/* Stats strip */}
          {allSkills.length > 0 && (
            <div style={{ display: 'flex', gap: 32, marginTop: 48, padding: '24px 0', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: a }}>{(p?.projects || []).length}+</div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Projects</div>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: a }}>{allSkills.length}+</div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Skills</div>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: a }}>{(p?.experience || []).length}+</div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Experiences</div>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: a }}>{(p?.certifications || []).length}+</div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>Certifications</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Skills */}
      {allSkills.length > 0 && (
        <section id="skills" style={{ padding: '64px 52px', background: '#fff' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 32 }}>
              <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1 }}>Skills</h2>
              <span style={{ fontSize: 14, color: '#94a3b8' }}>& expertise</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {allSkills.map((sk, i) => (
                <span key={sk} style={{ padding: '8px 20px', borderRadius: 100, fontSize: 13, fontWeight: 600, background: i % 4 === 0 ? a : i % 4 === 1 ? '#6366f1' : i % 4 === 2 ? '#0ea5e9' : '#10b981', color: '#fff', opacity: 0.85 + (i % 3) * 0.05 }}>
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {(p?.projects || []).length > 0 && (
        <section id="work" style={{ padding: '64px 52px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 32 }}>
              <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1 }}>Projects</h2>
              <span style={{ fontSize: 14, color: '#94a3b8' }}>selected work</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
              {(p.projects || []).map((proj, i) => (
                <div key={proj.id} style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', transition: 'transform 0.2s' }}>
                  {proj.image ? (
                    <img src={proj.image} alt={proj.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
                  ) : (
                    <div style={{ height: 140, background: i % 3 === 0 ? `${a}15` : i % 3 === 1 ? '#6366f115' : '#0ea5e915', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
                      {['🎨','⚡','🚀'][i % 3]}
                    </div>
                  )}
                  <div style={{ padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div style={{ fontSize: 15, fontWeight: 800 }}>{proj.name}</div>
                      {(proj.github || proj.demo) && (
                        <a href={proj.demo || proj.github} target="_blank" rel="noreferrer" style={{ color: a, textDecoration: 'none', flexShrink: 0 }}>
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>
                    {proj.description && <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.7, marginBottom: 10 }}>{proj.description}</p>}
                    {(proj.technologies || []).length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {proj.technologies.slice(0, 4).map(t => (
                          <span key={t} style={{ fontSize: 10, padding: '2px 9px', borderRadius: 100, background: `${a}12`, color: a, fontWeight: 600 }}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {(p?.experience || []).length > 0 && (
        <section style={{ padding: '64px 52px', background: '#fff' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1, marginBottom: 28 }}>Experience</h2>
            {(p.experience || []).map((exp, i) => (
              <div key={exp.id} style={{ display: 'flex', gap: 24, padding: '24px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: i % 3 === 0 ? `${a}15` : '#6366f115', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>💼</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 800 }}>{exp.position}</div>
                      <div style={{ fontSize: 13, color: a, fontWeight: 600 }}>{exp.company}</div>
                    </div>
                    <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>{exp.startDate && `${exp.startDate} — ${exp.current ? 'Present' : exp.endDate || ''}`}</div>
                  </div>
                  {exp.description && <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.7, marginTop: 6 }}>{exp.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {(p?.education || []).length > 0 && (
        <section style={{ padding: '64px 52px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1, marginBottom: 28 }}>Education</h2>
            {(p.education || []).map(edu => (
              <div key={edu.id} style={{ display: 'flex', gap: 24, padding: '20px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: `${a}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🎓</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 800 }}>{edu.institution}</div>
                      <div style={{ fontSize: 13, color: a, fontWeight: 600 }}>{edu.degree}</div>
                      {edu.grade && <div style={{ fontSize: 11, color: '#94a3b8' }}>GPA: {edu.grade}</div>}
                    </div>
                    <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>{edu.startYear} — {edu.endYear || 'Present'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {(p?.certifications || []).length > 0 && (
        <section style={{ padding: '64px 52px', background: '#fff' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1, marginBottom: 28 }}>Certifications</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
              {(p.certifications || []).map(cert => (
                <div key={cert.id} style={{ padding: 18, border: `2px solid ${a}20`, borderRadius: 16, background: `${a}06` }}>
                  <div style={{ fontSize: 24, marginBottom: 10 }}>🏅</div>
                  <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 3 }}>{cert.name}</div>
                  <div style={{ fontSize: 11, color: a, fontWeight: 600 }}>{cert.organization}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Achievements */}
      {(p?.achievements || []).length > 0 && (
        <section style={{ padding: '64px 52px' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 style={{ fontSize: 36, fontWeight: 900, letterSpacing: -1, marginBottom: 28 }}>Achievements</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
              {(p.achievements || []).map(ach => (
                <div key={ach.id} style={{ padding: 18, border: '1px solid rgba(0,0,0,0.08)', borderRadius: 16, background: '#fff' }}>
                  <span style={{ fontSize: 10, padding: '3px 10px', borderRadius: 100, background: `${a}12`, color: a, fontWeight: 700, display: 'inline-block', marginBottom: 10 }}>{ach.category}</span>
                  <div style={{ fontSize: 14, fontWeight: 800 }}>{ach.title}</div>
                  {ach.organization && <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>{ach.organization}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" style={{ padding: '72px 52px 90px', background: '#1a0a2e', color: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 48, fontWeight: 900, marginBottom: 12, letterSpacing: -2 }}>
            Let's work<br /><span style={{ color: a }}>together.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, marginBottom: 36 }}>Have a project in mind? I'd love to hear about it.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {personal.email && (
              <a href={`mailto:${personal.email}`} style={{ padding: '14px 32px', background: a, color: '#fff', borderRadius: 100, fontWeight: 700, fontSize: 15, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                <Mail size={16} /> {personal.email}
              </a>
            )}
            {personal.location && <div style={{ padding: '14px 24px', background: 'rgba(255,255,255,0.08)', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}><MapPin size={16} color={a} /> {personal.location}</div>}
          </div>
        </div>
      </section>

      <footer style={{ padding: '22px 52px', background: '#1a0a2e', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.25)', fontSize: 12 }}>
        <span>© {new Date().getFullYear()} {name}</span>
        <span>Built with DevFolio</span>
      </footer>
    </div>
  );
}
