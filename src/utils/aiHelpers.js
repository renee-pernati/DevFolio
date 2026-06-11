// Mock AI functions — replace with Anthropic API calls when desired

export async function generateBio(name, title, skills = []) {
  await delay(800);
  const skillList = skills.slice(0, 5).join(', ');
  const bios = [
    `${name || 'A passionate developer'} is a results-driven ${title || 'software engineer'} with expertise in ${skillList || 'modern web technologies'}. With a strong foundation in building scalable applications, ${name?.split(' ')[0] || 'they'} combines technical excellence with creative problem-solving to deliver exceptional digital experiences. Passionate about clean code, performance optimization, and staying at the forefront of emerging technologies.`,
    `Hi! I'm ${name || 'a developer'}, a dedicated ${title || 'full-stack developer'} who loves turning complex problems into elegant solutions. My toolkit includes ${skillList || 'various technologies'}, and I'm always eager to learn more. I thrive in collaborative environments and enjoy mentoring fellow developers. When not coding, I contribute to open-source and explore new tech.`,
    `${name || 'A software professional'} is an innovative ${title || 'engineer'} passionate about creating impactful digital products. With hands-on experience in ${skillList || 'modern development stacks'}, I specialize in building high-performance applications from concept to deployment. My approach combines technical depth with user-centered thinking to build software that truly matters.`,
  ];
  return bios[Math.floor(Math.random() * bios.length)];
}

export async function generateProjectDesc(projectNameOrRole, company = '', technologies = []) {
  await delay(700);
  const techs = Array.isArray(technologies) ? technologies.slice(0, 3).join(', ') : '';
  const isExperience = !!company;

  if (isExperience) {
    const descs = [
      `As ${projectNameOrRole} at ${company}, I designed and developed high-quality software solutions, collaborating with cross-functional teams to deliver features on time. Improved system performance by 30% through architectural optimizations and code reviews. Mentored junior engineers and contributed to technical roadmap planning.`,
      `Served as ${projectNameOrRole} at ${company}, leading the design and implementation of scalable backend services and responsive frontend interfaces. Worked closely with product managers to translate business requirements into technical solutions, while maintaining a high standard of code quality through testing and documentation.`,
      `In my role as ${projectNameOrRole} at ${company}, I spearheaded the development of core product features, reduced deployment time by 40% via CI/CD pipelines, and collaborated with UX designers to build accessible, pixel-perfect interfaces. Played a key role in agile sprint planning and retrospectives.`,
    ];
    return descs[Math.floor(Math.random() * descs.length)];
  }

  const descs = [
    `${projectNameOrRole} is a full-featured web application${techs ? ` built with ${techs}` : ''}. Designed with a focus on performance and user experience, it features real-time data processing, responsive design, and a robust REST API. The project showcases modern development practices including CI/CD, comprehensive testing, and clean architecture patterns.`,
    `A production-ready ${projectNameOrRole} application${techs ? ` leveraging ${techs}` : ''}. The system handles thousands of concurrent users with sub-100ms response times, features JWT authentication, real-time notifications, and a fully responsive UI. Built following SOLID principles with comprehensive unit and integration tests.`,
    `${projectNameOrRole} is an end-to-end application${techs ? ` powered by ${techs}` : ''}. Key features include an intuitive dashboard, data visualization, user authentication, and a scalable microservices architecture. Implemented agile development practices and achieved 95% test coverage.`,
  ];
  return descs[Math.floor(Math.random() * descs.length)];
}

export async function suggestSkills(title = '') {
  await delay(600);
  const lower = title.toLowerCase();
  const suggestions = [];

  if (lower.includes('front') || lower.includes('ui') || lower.includes('react') || lower.includes('vue')) {
    suggestions.push(
      { category: 'frontend', skill: 'React' },
      { category: 'frontend', skill: 'TypeScript' },
      { category: 'frontend', skill: 'Tailwind CSS' },
      { category: 'frontend', skill: 'Next.js' },
      { category: 'languages', skill: 'JavaScript' },
      { category: 'tools', skill: 'Git' },
      { category: 'tools', skill: 'Webpack' },
    );
  } else if (lower.includes('back') || lower.includes('node') || lower.includes('python') || lower.includes('java')) {
    suggestions.push(
      { category: 'backend', skill: 'Node.js' },
      { category: 'backend', skill: 'Express.js' },
      { category: 'backend', skill: 'REST APIs' },
      { category: 'languages', skill: 'Python' },
      { category: 'databases', skill: 'PostgreSQL' },
      { category: 'databases', skill: 'Redis' },
      { category: 'tools', skill: 'Docker' },
    );
  } else if (lower.includes('full') || lower.includes('stack')) {
    suggestions.push(
      { category: 'frontend', skill: 'React' },
      { category: 'frontend', skill: 'TypeScript' },
      { category: 'backend', skill: 'Node.js' },
      { category: 'backend', skill: 'REST APIs' },
      { category: 'languages', skill: 'JavaScript' },
      { category: 'databases', skill: 'MongoDB' },
      { category: 'databases', skill: 'PostgreSQL' },
      { category: 'tools', skill: 'Docker' },
      { category: 'tools', skill: 'AWS' },
    );
  } else if (lower.includes('data') || lower.includes('ml') || lower.includes('ai')) {
    suggestions.push(
      { category: 'languages', skill: 'Python' },
      { category: 'languages', skill: 'R' },
      { category: 'frameworks', skill: 'TensorFlow' },
      { category: 'frameworks', skill: 'PyTorch' },
      { category: 'tools', skill: 'Jupyter' },
      { category: 'databases', skill: 'SQL' },
      { category: 'tools', skill: 'Pandas' },
    );
  } else if (lower.includes('design') || lower.includes('ux') || lower.includes('ui')) {
    suggestions.push(
      { category: 'tools', skill: 'Figma' },
      { category: 'tools', skill: 'Adobe XD' },
      { category: 'frontend', skill: 'CSS3' },
      { category: 'frontend', skill: 'HTML5' },
      { category: 'tools', skill: 'Sketch' },
      { category: 'frontend', skill: 'Responsive Design' },
    );
  } else {
    suggestions.push(
      { category: 'languages', skill: 'JavaScript' },
      { category: 'frontend', skill: 'HTML5' },
      { category: 'frontend', skill: 'CSS3' },
      { category: 'tools', skill: 'Git' },
      { category: 'databases', skill: 'SQL' },
    );
  }

  return suggestions;
}

export async function generateResumeSummary(portfolio) {
  await delay(900);
  const name = portfolio?.personal?.fullName || 'The candidate';
  const title = portfolio?.personal?.title || 'professional';
  const skills = Object.values(portfolio?.skills || {}).flat().slice(0, 6).join(', ');
  const expCount = (portfolio?.experience || []).length;
  const projCount = (portfolio?.projects || []).length;

  return `${name} is a skilled ${title} with hands-on experience in ${skills || 'various technologies'}. With ${expCount} professional experience${expCount !== 1 ? 's' : ''} and ${projCount} notable project${projCount !== 1 ? 's' : ''}, they demonstrate a proven track record of delivering high-quality software solutions. Known for their strong analytical skills, collaborative approach, and commitment to continuous learning.`;
}

function delay(ms) {
  return new Promise(res => setTimeout(res, ms));
}
