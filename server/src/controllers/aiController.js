const OpenAI = require('openai');
const pdfParse = require('pdf-parse');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const improveText = async (req, res, next) => {
  try {
    const { text, type } = req.body;
    if (!text) return res.status(400).json({ message: 'Text is required' });

    const prompts = {
      bullet: `Rewrite this resume bullet point to be more impactful, quantified, and ATS-friendly. Return only the improved bullet point:\n"${text}"`,
      summary: `Write a professional resume summary (3-4 sentences) for someone with this background. Make it ATS-optimized:\n"${text}"`,
      ats: `Analyze this resume text and suggest 10 ATS keywords that should be included. Return as JSON array of strings:\n"${text}"`,
    };

    const prompt = prompts[type] || prompts.bullet;
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
    });

    const result = completion.choices[0].message.content.trim();
    res.json({ result, type });
  } catch (err) {
    if (err.code === 'invalid_api_key') return res.status(400).json({ message: 'Invalid OpenAI API key' });
    next(err);
  }
};

const calculateAtsScore = async (req, res, next) => {
  try {
    const { resumeData } = req.body;
    let score = 0;
    const feedback = [];

    // Scoring logic
    if (resumeData.personalInfo?.summary?.length > 50) { score += 15; } else { feedback.push('Add a professional summary (15 pts)'); }
    if (resumeData.experience?.length > 0) { score += 20; } else { feedback.push('Add work experience (20 pts)'); }
    if (resumeData.education?.length > 0) { score += 15; } else { feedback.push('Add education (15 pts)'); }
    if (resumeData.skills?.length > 0) { score += 10; } else { feedback.push('Add skills (10 pts)'); }
    if (resumeData.projects?.length > 0) { score += 8; } else { feedback.push('Add projects (8 pts)'); }
    if (resumeData.certifications?.length > 0) { score += 7; } else { feedback.push('Add certifications (7 pts)'); }
    if (resumeData.achievements?.length > 0) { score += 5; } else { feedback.push('Add achievements (5 pts)'); }
    if (resumeData.languages?.length > 0) { score += 3; } else { feedback.push('Add languages (3 pts)'); }
    if (resumeData.personalInfo?.linkedin) { score += 5; } else { feedback.push('Add LinkedIn URL (5 pts)'); }
    if (resumeData.personalInfo?.phone) { score += 5; } else { feedback.push('Add phone number (5 pts)'); }

    const bullets = resumeData.experience?.flatMap(e => e.bullets || []) || [];
    const quantified = bullets.filter(b => /\d/.test(b)).length;
    if (quantified > 0) { score += Math.min(15, quantified * 5); } else { feedback.push('Quantify achievements with numbers (15 pts)'); }

    res.json({ score: Math.min(100, score), feedback });
  } catch (err) { next(err); }
};

// ── Regex-based resume parser (no OpenAI required) ──────────────────────────

const SECTION_HEADING_RE = /^(work\s+experience|experience|employment|education|academic\s+background|skills|technical\s+skills|core\s+competencies|projects|personal\s+projects|certifications?|achievements?|awards?|honors?|languages?|summary|professional\s+summary|objective|career\s+objective|profile)\s*:?\s*$/i;

function normKey(raw) {
  const s = raw.trim().toLowerCase();
  if (/experience|employment/.test(s)) return 'experience';
  if (/education|academic/.test(s)) return 'education';
  if (/skill|competenc/.test(s)) return 'skills';
  if (/project/.test(s)) return 'projects';
  if (/certif/.test(s)) return 'certifications';
  if (/achieve|award|honor/.test(s)) return 'achievements';
  if (/language/.test(s)) return 'languages';
  if (/summary|objective|profile/.test(s)) return 'summary';
  return s;
}

function splitSections(text) {
  const lines = text.split(/\r?\n/);
  const sections = { header: [] };
  let current = 'header';

  for (const line of lines) {
    if (SECTION_HEADING_RE.test(line.trim())) {
      current = normKey(line.trim());
      if (!sections[current]) sections[current] = [];
    } else {
      sections[current].push(line);
    }
  }
  return sections;
}

// Date formats: "Jan 2022", "January 2022", "2022", "01/2022"
const DATE_RE = /((?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4}|\d{1,2}\/\d{4}|\d{4})/i;
const DATE_RANGE_RE = new RegExp(DATE_RE.source + '\\s*[-–—]\\s*(' + DATE_RE.source + '|Present|Current|Now)', 'i');

// Normalize date to "Mon YYYY" format expected by MonthYearPicker
const MONTH_MAP = { january:'Jan',february:'Feb',march:'Mar',april:'Apr',may:'May',june:'Jun',july:'Jul',august:'Aug',september:'Sep',october:'Oct',november:'Nov',december:'Dec' };
function normalizeDate(raw) {
  if (!raw) return '';
  const s = raw.trim();
  if (/^present|current|now$/i.test(s)) return 'Present';
  // "Month YYYY" or "Month Year"
  const mY = s.match(/^(\w+)\s+(\d{4})$/);
  if (mY) {
    const mon = MONTH_MAP[mY[1].toLowerCase()];
    return mon ? `${mon} ${mY[2]}` : s;
  }
  // "MM/YYYY"
  const slashY = s.match(/^(\d{1,2})\/(\d{4})$/);
  if (slashY) {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[parseInt(slashY[1]) - 1] || ''} ${slashY[2]}`;
  }
  // bare year
  if (/^\d{4}$/.test(s)) return s;
  return s;
}

// Degree normalizer — maps extracted text to Education.jsx dropdown values
const DEGREE_MAP = [
  [/ph\.?d|doctorate/i, 'Ph.D.'],
  [/m\.?d\b/i, 'M.D.'],
  [/j\.?d\b/i, 'J.D.'],
  [/m\.?b\.?a/i, 'MBA'],
  [/m\.?tech|m\.?e\b/i, 'M.Tech'],
  [/m\.?s\b|master.*science/i, 'M.S.'],
  [/m\.?a\b|master.*art/i, 'M.A.'],
  [/master/i, "Master's"],
  [/b\.?tech/i, 'B.Tech'],
  [/b\.?e\b/i, 'B.E.'],
  [/b\.?s\b|bachelor.*science/i, 'B.S.'],
  [/b\.?a\b|bachelor.*art/i, 'B.A.'],
  [/bachelor/i, "Bachelor's"],
  [/associate/i, "Associate's"],
  [/diploma/i, 'Diploma'],
  [/certificate/i, 'Certificate'],
  [/high\s*school|hsc|ssc|10th|12th/i, 'High School Diploma'],
];
function normalizeDegree(text) {
  for (const [re, val] of DEGREE_MAP) if (re.test(text)) return val;
  return '';
}

function parsePersonalInfo(lines, fullText) {
  // Search entire document for contact fields (handles multi-column PDFs)
  const full = fullText || lines.join('\n');

  const email = (full.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [])[0] || '';
  const phone = (full.match(/(?<![\w@.])(\+?\d[\d\s().\-]{7,}\d)(?![\w])/) || [])[1]?.trim() || '';
  const linkedin = (full.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w-]+/i) || [])[0] || '';
  const github = (full.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w-]+/i) || [])[0] || '';
  const website = (full.match(/https?:\/\/(?!.*(?:linkedin|github))[\w./\-?=&]+/i) || [])[0] || '';

  // Location: look for "City, State" or "City - PIN" or "City-560078" patterns
  const location = (
    full.match(/([A-Z][a-zA-Z\s]+[-,]\s*(?:[A-Z]{2,}|\d{5,6}))/m) ||
    full.match(/([A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+)*,\s*[A-Z][a-zA-Z]+)/m)
  )?.[1]?.trim() || '';

  // Name: scan header lines only — first short line with 2+ words, no digits/symbols
  const headerLines = lines.slice(0, 10); // only top of doc
  const nameLine = headerLines.find(l => {
    const t = l.trim();
    return t.length >= 3 && t.length <= 60
      && !t.includes('@') && !/\d/.test(t)
      && !/https?:\/\//i.test(t)
      && !/linkedin|github|contact|profile|resume|cv/i.test(t)
      && t.split(/\s+/).length >= 2; // at least 2 words
  })?.trim() || '';

  const nameParts = nameLine.split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return { firstName, lastName, email, phone, location, linkedin, github, website, summary: '' };
}

function parseSummary(lines) {
  return lines.map(l => l.trim()).filter(Boolean).join(' ');
}

function parseEducation(lines) {
  const entries = [];
  let cur = null;

  const flush = () => { if (cur && (cur.school || cur.degree)) entries.push(cur); cur = null; };

  for (const line of lines) {
    const t = line.trim();
    if (!t) { flush(); continue; }

    const dateRange = t.match(DATE_RANGE_RE);
    const degreeMatch = normalizeDegree(t);
    const gpaMatch = t.match(/(?:gpa|cgpa|score)[:\s]+([\d.]+(?:\s*\/\s*[\d.]+)?)/i);

    if (degreeMatch) {
      // New entry on degree line
      if (cur?.degree) flush();
      if (!cur) cur = { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' };
      cur.degree = degreeMatch;
      // Try to extract field from same line: "B.Tech in Computer Science"
      const fieldMatch = t.match(/(?:in|of)\s+([A-Za-z\s&]+?)(?:\s*[-–,|]|$)/i);
      if (fieldMatch) cur.field = fieldMatch[1].trim();
    } else if (dateRange) {
      if (!cur) cur = { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' };
      cur.startDate = normalizeDate(dateRange[1]);
      cur.endDate = normalizeDate(dateRange[2]);
    } else if (gpaMatch) {
      if (!cur) cur = { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' };
      cur.gpa = gpaMatch[1];
    } else {
      // Treat as school name if not yet set
      if (!cur) cur = { school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' };
      if (!cur.school) cur.school = t;
    }
  }
  flush();
  return entries;
}

function parseExperience(lines) {
  const entries = [];
  let cur = null;

  const flush = () => { if (cur && (cur.position || cur.company)) entries.push(cur); cur = null; };

  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    const dateRange = t.match(DATE_RANGE_RE);
    const isBullet = /^[•\-*▪➢◦▸]/.test(t);

    if (dateRange) {
      // Date range line — start new entry or attach to current
      if (cur?.startDate) flush();
      if (!cur) cur = { company: '', position: '', startDate: '', endDate: '', current: false, location: '', bullets: [] };
      cur.startDate = normalizeDate(dateRange[1]);
      const endRaw = dateRange[2];
      cur.current = /present|current|now/i.test(endRaw);
      cur.endDate = cur.current ? 'Present' : normalizeDate(endRaw);
    } else if (isBullet) {
      if (!cur) cur = { company: '', position: '', startDate: '', endDate: '', current: false, location: '', bullets: [] };
      cur.bullets.push(t.replace(/^[•\-*▪➢◦▸]\s*/, ''));
    } else if (cur) {
      // Fill position then company
      if (!cur.position) cur.position = t;
      else if (!cur.company) cur.company = t;
    } else {
      // Line before any date — likely a job title or company
      cur = { company: '', position: t, startDate: '', endDate: '', current: false, location: '', bullets: [] };
    }
  }
  flush();
  return entries;
}

function parseSkills(lines) {
  const groups = [];
  let cur = null;

  // These patterns indicate contact info, not skills — skip them
  const isContactNoise = (s) =>
    /@/.test(s) ||
    /^\+?[\d\s().\-]{7,}$/.test(s) ||
    /linkedin\.com|github\.com/i.test(s) ||
    /https?:\/\//i.test(s) ||
    /^[\d\s\-+().]{6,}$/.test(s) ||
    /bangalore|mumbai|delhi|hyderabad|chennai|pune|kolkata/i.test(s) ||
    /\d{5,}/.test(s) || // PIN codes
    /contactprofile|contact\s*profile/i.test(s);

  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    // "Category: item1, item2" or "Category – item1, item2"
    const catMatch = t.match(/^([^:–|•,]{2,40})[:\-–|]\s*(.+)$/);
    if (catMatch && !/^[•\-*]/.test(t)) {
      const items = catMatch[2].split(/[,;|]/).map(s => s.trim()).filter(s => s && !isContactNoise(s));
      if (items.length > 0) {
        groups.push({ category: catMatch[1].trim(), items });
        cur = groups[groups.length - 1];
        continue;
      }
    }

    // Plain comma/bullet list
    const items = t.replace(/^[•\-*▪]\s*/, '').split(/[,;|]/).map(s => s.trim()).filter(s => s && !isContactNoise(s));
    if (items.length === 0) continue;
    if (!cur) { cur = { category: 'Skills', items: [] }; groups.push(cur); }
    cur.items.push(...items);
  }

  return groups.map(g => ({ ...g, items: [...new Set(g.items)] }));
}

function parseProjects(lines) {
  const entries = [];
  let cur = null;

  const flush = () => { if (cur?.name) entries.push(cur); cur = null; };

  for (const line of lines) {
    const t = line.trim();
    if (!t) { flush(); continue; }

    const isBullet = /^[•\-*▪➢◦▸]/.test(t);
    const gh = t.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w/\-]+/i);
    const lk = t.match(/https?:\/\/[\w./\-?=&]+/i);
    const techMatch = t.match(/(?:tech(?:nologies)?|stack|built\s+with|tools?)[:\s]+(.+)/i);

    if (isBullet && cur) {
      cur.description += (cur.description ? ' ' : '') + t.replace(/^[•\-*▪➢◦▸]\s*/, '');
    } else if (gh) {
      if (cur) cur.github = gh[0]; else cur = { name: '', description: '', technologies: [], link: '', github: gh[0] };
    } else if (lk && cur) {
      cur.link = lk[0];
    } else if (techMatch && cur) {
      cur.technologies = techMatch[1].split(/[,;|]/).map(s => s.trim()).filter(Boolean);
    } else if (!isBullet && t.length < 100) {
      flush();
      cur = { name: t, description: '', technologies: [], link: '', github: '' };
    } else if (cur) {
      cur.description += (cur.description ? ' ' : '') + t;
    }
  }
  flush();
  return entries;
}

function parseCertifications(lines) {
  return lines
    .map(l => l.trim().replace(/^[•\-*▪]\s*/, ''))
    .filter(Boolean)
    .map(t => {
      const yearMatch = t.match(/(\d{4})/);
      const issuerMatch = t.match(/(?:by|from|issued\s+by)[:\s]+([^,|]+)/i);
      const name = t.replace(/\d{4}/, '').replace(/(?:by|from|issued\s+by)[:\s]+[^,|]+/i, '').replace(/[|,\-–]+$/, '').trim();
      return { name, issuer: issuerMatch?.[1]?.trim() || '', date: yearMatch?.[1] || '', url: '' };
    });
}

function parseAchievements(lines) {
  return lines
    .map(l => l.trim().replace(/^[•\-*▪➢]\s*/, ''))
    .filter(Boolean)
    .map(t => ({ title: t, description: '' }));
}

function parseLanguages(lines) {
  return lines
    .map(l => l.trim().replace(/^[•\-*▪]\s*/, ''))
    .filter(Boolean)
    .map(t => {
      const parts = t.split(/[-–:,|]/);
      return { language: parts[0]?.trim() || t, proficiency: parts[1]?.trim() || '' };
    });
}

const parseResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'PDF file is required' });

    const { text } = await pdfParse(req.file.buffer);
    if (!text?.trim()) return res.status(400).json({ message: 'Could not extract text from PDF' });

const parseResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'PDF file is required' });

    const { text } = await pdfParse(req.file.buffer);
    if (!text?.trim()) return res.status(400).json({ message: 'Could not extract text from PDF' });

    console.log('=== RAW PDF TEXT (first 2000 chars) ===\n', text.slice(0, 2000));

    const sections = splitSections(text);
    console.log('=== SECTIONS ===', Object.keys(sections));
    console.log('=== HEADER ===', sections['header']?.slice(0, 10));

    const get = (key) => sections[key] || [];
    const personalInfo = parsePersonalInfo(get('header'), text);
    console.log('=== personalInfo ===', personalInfo);

    const summaryLines = get('summary');
    if (summaryLines.length) personalInfo.summary = parseSummary(summaryLines);

    res.json({
      personalInfo,
      education:      parseEducation(get('education')),
      experience:     parseExperience(get('experience')),
      skills:         parseSkills(get('skills')),
      projects:       parseProjects(get('projects')),
      certifications: parseCertifications(get('certifications')),
      achievements:   parseAchievements(get('achievements')),
      languages:      parseLanguages(get('languages')),
    });
  } catch (err) { next(err); }
};
  } catch (err) { next(err); }
};

module.exports = { improveText, calculateAtsScore, parseResume };
