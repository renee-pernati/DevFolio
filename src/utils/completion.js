export function getCompletionScore(portfolio) {
  if (!portfolio) return 0;

  const checks = [
    // Personal (35 points)
    { points: 8, check: () => portfolio.personal?.fullName?.trim() },
    { points: 7, check: () => portfolio.personal?.title?.trim() },
    { points: 8, check: () => portfolio.personal?.about?.trim() },
    { points: 5, check: () => portfolio.personal?.email?.trim() },
    { points: 4, check: () => portfolio.personal?.profilePicture },
    { points: 3, check: () => portfolio.personal?.location?.trim() },

    // Social (10 points)
    { points: 5, check: () => portfolio.social?.github?.trim() || portfolio.social?.linkedin?.trim() },
    { points: 5, check: () => portfolio.social?.linkedin?.trim() },

    // Skills (15 points)
    { points: 5, check: () => Object.values(portfolio.skills || {}).flat().length >= 3 },
    { points: 5, check: () => Object.values(portfolio.skills || {}).flat().length >= 8 },
    { points: 5, check: () => Object.values(portfolio.skills || {}).flat().length >= 15 },

    // Education (10 points)
    { points: 10, check: () => (portfolio.education || []).length >= 1 },

    // Experience (10 points)
    { points: 10, check: () => (portfolio.experience || []).length >= 1 },

    // Projects (15 points)
    { points: 5, check: () => (portfolio.projects || []).length >= 1 },
    { points: 5, check: () => (portfolio.projects || []).length >= 2 },
    { points: 5, check: () => (portfolio.projects || []).some(p => p.github || p.demo) },

    // Certifications (5 points)
    { points: 5, check: () => (portfolio.certifications || []).length >= 1 },
  ];

  const total = checks.reduce((sum, c) => sum + c.points, 0);
  const earned = checks.filter(c => c.check()).reduce((sum, c) => sum + c.points, 0);

  return Math.round((earned / total) * 100);
}

export function getSectionScore(portfolio, section) {
  if (!portfolio) return 0;

  const scores = {
    personal: () => {
      const p = portfolio.personal || {};
      let s = 0;
      if (p.fullName?.trim()) s += 30;
      if (p.title?.trim()) s += 25;
      if (p.about?.trim()) s += 25;
      if (p.email?.trim()) s += 10;
      if (p.profilePicture) s += 10;
      return s;
    },
    social: () => {
      const s = portfolio.social || {};
      const filled = ['github', 'linkedin', 'twitter', 'instagram', 'youtube', 'portfolio']
        .filter(k => s[k]?.trim()).length;
      return Math.min(100, filled * 20);
    },
    skills: () => {
      const count = Object.values(portfolio.skills || {}).flat().length;
      if (count >= 15) return 100;
      if (count >= 8) return 70;
      if (count >= 3) return 40;
      if (count >= 1) return 20;
      return 0;
    },
    education: () => {
      const e = portfolio.education || [];
      if (e.length === 0) return 0;
      const hasComplete = e.some(x => x.institution?.trim() && x.degree?.trim());
      return hasComplete ? 100 : 50;
    },
    experience: () => {
      const e = portfolio.experience || [];
      if (e.length === 0) return 0;
      const hasComplete = e.some(x => x.company?.trim() && x.position?.trim());
      return hasComplete ? 100 : 50;
    },
    projects: () => {
      const proj = portfolio.projects || [];
      if (proj.length === 0) return 0;
      if (proj.length >= 3) return 100;
      const hasComplete = proj.some(x => x.name?.trim() && x.description?.trim());
      return hasComplete ? Math.min(90, proj.length * 30) : 20;
    },
    certifications: () => (portfolio.certifications || []).length > 0 ? 100 : 0,
    achievements: () => (portfolio.achievements || []).length > 0 ? 100 : 0,
    theme: () => portfolio.theme ? 100 : 0,
  };

  return scores[section] ? scores[section]() : 0;
}
