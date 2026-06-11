import JSZip from 'jszip';

export async function downloadPortfolioZip(portfolio) {
  const zip = new JSZip();

  const css = generateCSS(portfolio);
  const html = generateHTML(portfolio, css);
  const js = generateJS();

  zip.file('index.html', html);
  zip.file('style.css', css);
  zip.file('script.js', js);
  zip.file('README.md', generateReadme(portfolio));

  const blob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(blob, `${(portfolio.name || 'portfolio').replace(/\s+/g, '-').toLowerCase()}.zip`);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function generateReadme(p) {
  return `# ${p.name || 'Portfolio'}

Generated with **DevFolio** — Professional Portfolio Generator

## Structure
- \`index.html\` — Main HTML file
- \`style.css\` — All styles
- \`script.js\` — Interactive features

## Deployment
Upload all files to any static host:
- **GitHub Pages**: Push to a \`gh-pages\` branch
- **Netlify**: Drag & drop the folder
- **Vercel**: Import from GitHub

---
Built with DevFolio
`;
}

function generateCSS(p) {
  const a = p?.accentColor || '#6366f1';
  const f = p?.font || 'Inter';
  const theme = p?.theme || 'modern-dark';

  const isDark = theme !== 'minimal-white' && theme !== 'creative';
  const bg = isDark ? '#0f0f13' : theme === 'creative' ? '#fdf4ff' : '#ffffff';
  const text = isDark ? '#f8f8ff' : '#0f172a';
  const muted = isDark ? '#a1a1cc' : '#64748b';
  const cardBg = isDark ? '#1e1e2e' : '#f8fafc';
  const borderColor = isDark ? '#2d2d42' : '#e2e8f0';

  return `/* DevFolio — Generated Portfolio */
@import url('https://fonts.googleapis.com/css2?family=${f.replace(/ /g,'+')}:wght@300;400;500;600;700;800;900&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

:root {
  --accent: ${a};
  --bg: ${bg};
  --bg-card: ${cardBg};
  --text: ${text};
  --muted: ${muted};
  --border: ${borderColor};
  --font: '${f}', system-ui, sans-serif;
  --radius: 12px;
}

body{font-family:var(--font);background:var(--bg);color:var(--text);line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{line-height:1.2;font-weight:800}
a{color:var(--accent);text-decoration:none;transition:.2s}
a:hover{opacity:.8}
img{max-width:100%;border-radius:8px}

.container{max-width:900px;margin:0 auto;padding:0 40px}

/* Navbar */
.navbar{position:sticky;top:0;z-index:100;padding:16px 40px;display:flex;justify-content:space-between;align-items:center;background:${isDark ? 'rgba(15,15,19,0.92)' : 'rgba(255,255,255,0.92)'};backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}
.nav-logo{font-size:18px;font-weight:900;color:var(--accent)}
.nav-links{display:flex;gap:24px;list-style:none}
.nav-links a{font-size:13px;color:var(--muted);font-weight:500}
.nav-links a:hover{color:var(--text)}
.menu-toggle{display:none;background:none;border:none;cursor:pointer;color:var(--text)}

/* Hero */
.hero{padding:90px 40px;max-width:900px;margin:0 auto;display:flex;align-items:center;gap:52px}
.hero-text{flex:1}
.hero-label{font-size:12px;font-weight:700;color:var(--accent);letter-spacing:2px;text-transform:uppercase;margin-bottom:12px;display:block}
.hero h1{font-size:52px;font-weight:900;line-height:1.05;margin-bottom:14px;letter-spacing:-1.5px}
.hero-title{font-size:20px;color:var(--muted);margin-bottom:20px;font-weight:400}
.hero-bio{font-size:15px;color:var(--muted);line-height:1.8;max-width:500px;margin-bottom:28px}
.hero-avatar{width:180px;height:180px;border-radius:50%;object-fit:cover;border:3px solid ${a}44;flex-shrink:0}
.hero-avatar-placeholder{width:180px;height:180px;border-radius:50%;background:${a}18;border:3px solid ${a}44;display:flex;align-items:center;justify-content:center;font-size:60px;flex-shrink:0}

/* Buttons */
.btn-row{display:flex;gap:12px;flex-wrap:wrap}
.btn{padding:11px 26px;border-radius:8px;font-weight:600;font-size:14px;cursor:pointer;border:none;display:inline-flex;align-items:center;gap:8px;transition:.2s}
.btn-primary{background:var(--accent);color:#fff}
.btn-primary:hover{opacity:.88;transform:translateY(-1px)}
.btn-outline{background:transparent;color:var(--text);border:2px solid var(--border)}
.btn-outline:hover{border-color:var(--accent);color:var(--accent)}

/* Social links */
.social-row{display:flex;gap:10px;margin-bottom:24px;flex-wrap:wrap}
.social-link{width:38px;height:38px;border-radius:8px;background:${a}15;color:var(--accent);display:flex;align-items:center;justify-content:center;border:1px solid ${a}30;transition:.2s}
.social-link:hover{background:${a}28;transform:translateY(-2px)}
.social-link svg{width:16px;height:16px}

/* Sections */
section{padding:72px 40px}
.section-inner{max-width:900px;margin:0 auto}
.alt-bg{background:${isDark ? '#1a1a24' : '#f8fafc'}}
.section-label{font-size:11px;font-weight:700;color:var(--accent);letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;display:block}
section h2{font-size:34px;font-weight:900;margin-bottom:42px;letter-spacing:-1px}

/* Cards */
.card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:24px;margin-bottom:14px;transition:.2s}
.card:hover{border-color:${a}44}
.card-title{font-size:16px;font-weight:700;margin-bottom:3px}
.card-sub{font-size:13px;color:var(--accent);font-weight:600;margin-bottom:6px}
.card-meta{font-size:12px;color:var(--muted);margin-bottom:8px}
.card-text{font-size:13px;color:var(--muted);line-height:1.7}

/* Skills */
.skill-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
.skill-cat{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:16px}
.skill-cat-title{font-size:11px;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px}
.skill-tags{display:flex;flex-wrap:wrap;gap:6px}
.skill-tag{font-size:11px;padding:3px 9px;border-radius:100px;background:${a}14;color:var(--muted);border:1px solid var(--border)}

/* Projects */
.project-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px}
.project-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;transition:.2s}
.project-card:hover{transform:translateY(-3px);box-shadow:0 12px 32px ${a}18}
.project-img{width:100%;height:160px;object-fit:cover;background:${a}12}
.project-img-placeholder{height:130px;background:${a}10;display:flex;align-items:center;justify-content:center;font-size:36px}
.project-body{padding:18px}
.project-links{display:flex;gap:10px;margin-top:12px}
.project-link{font-size:12px;color:var(--accent);display:flex;align-items:center;gap:5px;background:${a}12;padding:5px 12px;border-radius:6px;border:1px solid ${a}22}

/* Tags */
.tag{display:inline-block;padding:3px 10px;border-radius:100px;font-size:11px;font-weight:600;background:${a}15;color:var(--accent);border:1px solid ${a}28;margin:0 5px 5px 0}

/* Contact */
.contact-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px}
.contact-item{display:flex;align-items:center;gap:12px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:16px}
.contact-icon{width:40px;height:40px;border-radius:10px;background:${a}15;display:flex;align-items:center;justify-content:center;color:var(--accent);flex-shrink:0}
.contact-icon svg{width:18px;height:18px}
.contact-label{font-size:11px;color:var(--muted);margin-bottom:2px}
.contact-value{font-size:13px;color:var(--text);font-weight:500}

/* Footer */
footer{background:${isDark ? '#1a1a24' : '#f1f5f9'};border-top:1px solid var(--border);padding:24px 40px;text-align:center;color:var(--muted);font-size:13px}

/* Responsive */
@media(max-width:768px){
  .navbar{padding:14px 20px}
  .nav-links{display:none}
  .nav-links.open{display:flex;flex-direction:column;position:fixed;top:56px;left:0;right:0;background:var(--bg);padding:20px;border-bottom:1px solid var(--border);z-index:99}
  .menu-toggle{display:flex}
  .hero{flex-direction:column;padding:48px 20px;text-align:center;gap:28px}
  .hero h1{font-size:36px}
  .hero-avatar,.hero-avatar-placeholder{width:120px;height:120px;font-size:40px}
  .btn-row,.social-row{justify-content:center}
  section{padding:48px 20px}
  section h2{font-size:26px;margin-bottom:28px}
  .skill-grid,.project-grid,.contact-grid{grid-template-columns:1fr}
  .hero-bio{text-align:left}
  footer{padding:20px}
}
`;
}

function generateHTML(p, css) {
  const personal = p?.personal || {};
  const social = p?.social || {};
  const skills = p?.skills || {};
  const a = p?.accentColor || '#6366f1';
  const name = personal.fullName || 'Your Name';

  const socialIcons = {
    github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    twitter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>`,
    instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    youtube: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>`,
  };

  const skillCats = [
    { key: 'frontend', label: 'Frontend' }, { key: 'backend', label: 'Backend' },
    { key: 'languages', label: 'Languages' }, { key: 'databases', label: 'Databases' },
    { key: 'frameworks', label: 'Frameworks' }, { key: 'tools', label: 'Tools' },
  ].filter(c => (skills[c.key] || []).length > 0);

  const socialLinks = Object.entries(social)
    .filter(([k, v]) => v && k !== 'custom' && typeof v === 'string')
    .map(([k, v]) => socialIcons[k] ? `<a href="${v}" target="_blank" class="social-link" title="${k}">${socialIcons[k]}</a>` : '')
    .filter(Boolean).join('\n');

  const skillsHTML = skillCats.length > 0 ? `
  <section id="skills" class="alt-bg">
    <div class="section-inner">
      <span class="section-label">What I Know</span>
      <h2>Skills & Expertise</h2>
      <div class="skill-grid">
        ${skillCats.map(cat => `
          <div class="skill-cat">
            <div class="skill-cat-title">${cat.label}</div>
            <div class="skill-tags">
              ${(skills[cat.key] || []).map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>` : '';

  const expHTML = (p?.experience || []).length > 0 ? `
  <section id="experience">
    <div class="section-inner">
      <span class="section-label">Career</span>
      <h2>Work Experience</h2>
      ${(p.experience || []).map(exp => `
        <div class="card">
          <div class="card-title">${exp.position || ''}</div>
          <div class="card-sub">${exp.company || ''}</div>
          <div class="card-meta">${exp.startDate ? `${exp.startDate} — ${exp.current ? 'Present' : exp.endDate || ''}` : ''}</div>
          ${exp.description ? `<p class="card-text">${exp.description}</p>` : ''}
        </div>`).join('')}
    </div>
  </section>` : '';

  const projHTML = (p?.projects || []).length > 0 ? `
  <section id="projects" class="alt-bg">
    <div class="section-inner">
      <span class="section-label">Portfolio</span>
      <h2>Featured Projects</h2>
      <div class="project-grid">
        ${(p.projects || []).map(proj => `
          <div class="project-card">
            ${proj.image ? `<img src="${proj.image}" alt="${proj.name}" class="project-img" />` : `<div class="project-img-placeholder">🚀</div>`}
            <div class="project-body">
              <div class="card-title">${proj.name || ''}</div>
              ${proj.description ? `<p class="card-text" style="margin-top:6px">${proj.description}</p>` : ''}
              ${(proj.technologies || []).length > 0 ? `<div style="margin-top:10px">${proj.technologies.slice(0,5).map(t=>`<span class="tag">${t}</span>`).join('')}</div>` : ''}
              <div class="project-links">
                ${proj.github ? `<a href="${proj.github}" target="_blank" class="project-link">↗ GitHub</a>` : ''}
                ${proj.demo ? `<a href="${proj.demo}" target="_blank" class="project-link">↗ Live Demo</a>` : ''}
              </div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>` : '';

  const eduHTML = (p?.education || []).length > 0 ? `
  <section id="education">
    <div class="section-inner">
      <span class="section-label">Academic</span>
      <h2>Education</h2>
      ${(p.education || []).map(edu => `
        <div class="card">
          <div class="card-title">${edu.institution || ''}</div>
          <div class="card-sub">${edu.degree || ''}</div>
          <div class="card-meta">${edu.startYear ? `${edu.startYear} — ${edu.endYear || 'Present'}` : ''}${edu.grade ? ` · GPA: ${edu.grade}` : ''}</div>
          ${edu.description ? `<p class="card-text">${edu.description}</p>` : ''}
        </div>`).join('')}
    </div>
  </section>` : '';

  const certHTML = (p?.certifications || []).length > 0 ? `
  <section id="certifications" class="alt-bg">
    <div class="section-inner">
      <span class="section-label">Credentials</span>
      <h2>Certifications</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px">
        ${(p.certifications || []).map(cert => `
          <div class="card" style="padding:18px">
            <div style="font-size:26px;margin-bottom:10px">🏆</div>
            <div class="card-title">${cert.name || ''}</div>
            <div class="card-sub">${cert.organization || ''}</div>
            ${cert.issueDate ? `<div class="card-meta">${cert.issueDate}</div>` : ''}
            ${cert.credentialLink ? `<a href="${cert.credentialLink}" target="_blank" class="project-link" style="margin-top:8px;display:inline-flex">View Credential</a>` : ''}
          </div>`).join('')}
      </div>
    </div>
  </section>` : '';

  const achHTML = (p?.achievements || []).length > 0 ? `
  <section id="achievements">
    <div class="section-inner">
      <span class="section-label">Recognition</span>
      <h2>Achievements</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px">
        ${(p.achievements || []).map(ach => `
          <div class="card" style="padding:18px">
            <span class="tag" style="margin-bottom:10px;display:inline-block">${ach.category || ''}</span>
            <div class="card-title">${ach.title || ''}</div>
            ${ach.organization ? `<div class="card-sub">${ach.organization}</div>` : ''}
            ${ach.description ? `<p class="card-text" style="margin-top:4px">${ach.description}</p>` : ''}
          </div>`).join('')}
      </div>
    </div>
  </section>` : '';

  const contactHTML = `
  <section id="contact" class="alt-bg">
    <div class="section-inner">
      <span class="section-label">Get In Touch</span>
      <h2>Contact Me</h2>
      <div class="contact-grid">
        ${personal.email ? `<div class="contact-item"><div class="contact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div><div><div class="contact-label">Email</div><a class="contact-value" href="mailto:${personal.email}">${personal.email}</a></div></div>` : ''}
        ${personal.phone ? `<div class="contact-item"><div class="contact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.22 2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div><div><div class="contact-label">Phone</div><span class="contact-value">${personal.phone}</span></div></div>` : ''}
        ${personal.location ? `<div class="contact-item"><div class="contact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div><div><div class="contact-label">Location</div><span class="contact-value">${personal.location}</span></div></div>` : ''}
        ${personal.website ? `<div class="contact-item"><div class="contact-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div><div><div class="contact-label">Website</div><a class="contact-value" href="${personal.website}" target="_blank">${personal.website.replace('https://','')}</a></div></div>` : ''}
      </div>
    </div>
  </section>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${name} — ${personal.title || 'Developer'} portfolio">
  <title>${name} — ${personal.title || 'Portfolio'}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Navbar -->
  <nav class="navbar">
    <div class="nav-logo">${name.split(' ')[0]}.dev</div>
    <ul class="nav-links" id="nav-menu">
      <li><a href="#about">About</a></li>
      ${skillCats.length > 0 ? '<li><a href="#skills">Skills</a></li>' : ''}
      ${(p?.experience||[]).length > 0 ? '<li><a href="#experience">Experience</a></li>' : ''}
      ${(p?.projects||[]).length > 0 ? '<li><a href="#projects">Projects</a></li>' : ''}
      <li><a href="#contact">Contact</a></li>
    </ul>
    <button class="menu-toggle" id="menu-btn" aria-label="Toggle menu">
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    </button>
  </nav>

  <!-- Hero -->
  <section id="about">
    <div class="hero">
      <div class="hero-text">
        <span class="hero-label">Hello, I'm</span>
        <h1>${name}</h1>
        <p class="hero-title">${personal.title || 'Developer & Creator'}</p>
        ${socialLinks ? `<div class="social-row">${socialLinks}</div>` : ''}
        ${personal.about ? `<p class="hero-bio">${personal.about}</p>` : ''}
        <div class="btn-row">
          ${personal.resume ? `<a href="${personal.resume}" class="btn btn-primary" target="_blank">Download Resume</a>` : ''}
          <a href="#contact" class="btn btn-outline">Contact Me</a>
        </div>
      </div>
      ${personal.profilePicture
        ? `<img src="${personal.profilePicture}" alt="${name}" class="hero-avatar" />`
        : `<div class="hero-avatar-placeholder">${name[0] || '?'}</div>`
      }
    </div>
  </section>

  ${skillsHTML}
  ${expHTML}
  ${projHTML}
  ${eduHTML}
  ${certHTML}
  ${achHTML}
  ${contactHTML}

  <footer>
    <p>© ${new Date().getFullYear()} ${name} · Built with DevFolio</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;
}

function generateJS() {
  return `// DevFolio — Portfolio Script

// Mobile nav toggle
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .project-card, .skill-cat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    navbar.style.boxShadow = window.scrollY > 40 ? '0 4px 24px rgba(0,0,0,0.2)' : 'none';
  }
});

console.log('Portfolio loaded successfully ✨');
`;
}
