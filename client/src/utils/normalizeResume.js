/**
 * Normalizes raw resume data so every template receives
 * a clean, fully-structured object with no undefined/null fields.
 */
export function normalizeResume(data = {}) {
  const p = data.personalInfo || {};

  return {
    title: data.title || 'My Resume',
    template: data.template || 'modernPro',
    themeColor: data.themeColor || '#6366f1',
    isPublic: data.isPublic || false,

    personalInfo: {
      firstName: p.firstName || '',
      lastName: p.lastName || '',
      fullName: `${p.firstName || ''} ${p.lastName || ''}`.trim() || 'Your Name',
      email: p.email || '',
      phone: p.phone || '',
      location: p.location || '',
      website: p.website || '',
      linkedin: p.linkedin || '',
      summary: p.summary || '',
    },

    education: (data.education || []).map(e => ({
      school: e.school || '',
      degree: e.degree || '',
      field: e.field || '',
      startDate: e.startDate || '',
      endDate: e.endDate || '',
      gpa: e.gpa || '',
      description: e.description || '',
      bullets: Array.isArray(e.bullets) ? e.bullets.filter(Boolean) : [],
    })),

    experience: (data.experience || []).map(e => ({
      company: e.company || '',
      position: e.position || '',
      location: e.location || '',
      startDate: e.startDate || '',
      endDate: e.endDate || '',
      current: e.current || false,
      bullets: Array.isArray(e.bullets) ? e.bullets.filter(Boolean) : [],
    })),

    skills: (data.skills || []).map(s => {
      // If it's already an object with items, keep it
      if (typeof s === 'object' && s !== null && Array.isArray(s.items)) {
        return {
          category: s.category || '',
          items: s.items.filter(Boolean),
        };
      }
      // If it's just a string, it might be a legacy skill or manual entry
      if (typeof s === 'string' && s.trim()) {
        return { category: '', items: [s.trim()] };
      }
      return null;
    }).filter(s => s && s.items.length > 0),

    projects: (data.projects || []).map(pr => ({
      name: pr.name || '',
      description: pr.description || '',
      bullets: Array.isArray(pr.bullets) ? pr.bullets.filter(Boolean) : [],
      technologies: Array.isArray(pr.technologies) ? pr.technologies.filter(Boolean) : [],
      link: pr.link || '',
      github: pr.github || '',
      startDate: pr.startDate || '',
      endDate: pr.endDate || '',
    })),

    certifications: (data.certifications || []).map(c => ({
      name: c.name || '',
      issuer: c.issuer || '',
      issueDate: c.issueDate || '',
      expiryDate: c.expiryDate || '',
      credentialId: c.credentialId || '',
      url: c.url || '',
    })),

    achievements: (data.achievements || []).map(a => ({
      title: a.title || '',
      description: a.description || '',
      bullets: Array.isArray(a.bullets) ? a.bullets.filter(Boolean) : [],
      date: a.date || '',
      issuer: a.issuer || '',
    })),

    languages: (data.languages || []).map(l => ({
      language: l.language || '',
      proficiency: l.proficiency || 'Intermediate',
    })),
  };
}

/** Returns display date range string */
export function dateRange(start, end, current) {
  if (!start && !end) return '';
  if (current) return `${start} – Present`;
  return `${start}${end ? ` – ${end}` : ''}`;
}

/** Flattens all skill items into a single array */
export function flatSkills(skills) {
  return skills.flatMap(s => s.items);
}
