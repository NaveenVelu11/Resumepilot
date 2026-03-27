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

/**
 * Normalizes AI output to match the strict Redux/Mongoose schema.
 * Handles date formatting (MMM YYYY), bullet conversion, and defaults.
 */
const normalizeResumeData = (data) => {
  const formatDate = (dateStr) => {
    if (!dateStr || /present|current|now/i.test(dateStr)) return 'Present';
    // Try to extract MMM YYYY
    const match = dateStr.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[\s,]+(\d{4})/i);
    if (match) return `${match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase()} ${match[2]}`;
    // Fallback to year only if found
    const yearMatch = dateStr.match(/\d{4}/);
    return yearMatch ? yearMatch[0] : dateStr;
  };

  const toBullets = (val) => {
    if (Array.isArray(val)) return val.map(s => s.trim()).filter(Boolean);
    if (typeof val === 'string') return val.split('\n').map(s => s.trim().replace(/^[•\-*]\s*/, '')).filter(Boolean);
    return [];
  };

  return {
    personalInfo: {
      firstName: data.personalInfo?.firstName || '',
      lastName: data.personalInfo?.lastName || '',
      email: data.personalInfo?.email || '',
      phone: data.personalInfo?.phone || '',
      location: data.personalInfo?.location || '',
      website: data.personalInfo?.website || '',
      linkedin: data.personalInfo?.linkedin || '',
      summary: data.personalInfo?.summary || '',
    },
    education: (data.education || []).map(e => ({
      school: e.school || '',
      degree: e.degree || '',
      field: e.field || '',
      startDate: formatDate(e.startDate),
      endDate: formatDate(e.endDate),
      gpa: e.gpa || '',
      description: e.description || '',
    })),
    experience: (data.experience || []).map(e => ({
      company: e.company || '',
      position: e.position || '',
      location: e.location || '',
      startDate: formatDate(e.startDate),
      endDate: formatDate(e.endDate),
      current: /present/i.test(e.endDate || ''),
      bullets: toBullets(e.bullets || e.description),
    })),
    skills: (data.skills || []).map(s => ({
      category: s.category || 'General',
      items: Array.isArray(s.items) ? s.items : (s.items || '').split(/[,;]/).map(i => i.trim()).filter(Boolean),
    })),
    projects: (data.projects || []).map(p => ({
      name: p.name || '',
      description: p.description || '',
      bullets: toBullets(p.bullets || p.description),
      technologies: Array.isArray(p.technologies) ? p.technologies : [],
      link: p.link || '',
      github: p.github || '',
    }))
  };
};

const parseResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'PDF file is required' });

    const { text } = await pdfParse(req.file.buffer);
    if (!text?.trim()) return res.status(400).json({ message: 'Could not extract text from PDF' });

    const systemPrompt = `You are an expert resume parser. Extract information from the provided text into a strict JSON format.
Rules:
1. Dates must be normalized to "MMM YYYY" (e.g., "Jan 2022") or "Present".
2. Convert experience and project descriptions into an array of concise bullet points.
3. If a field is missing, use an empty string or empty array.
4. Output ONLY valid JSON.

Schema:
{
  "personalInfo": { "firstName": "", "lastName": "", "email": "", "phone": "", "location": "", "website": "", "linkedin": "", "summary": "" },
  "education": [{ "school": "", "degree": "", "field": "", "startDate": "", "endDate": "", "gpa": "", "description": "" }],
  "experience": [{ "company": "", "position": "", "location": "", "startDate": "", "endDate": "", "bullets": [] }],
  "skills": [{ "category": "", "items": [] }],
  "projects": [{ "name": "", "description": "", "bullets": [], "technologies": [], "link": "", "github": "" }]
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Extract data from this resume text:\n\n${text}` }
      ],
      response_format: { type: 'json_object' }
    });

    const aiOutput = JSON.parse(completion.choices[0].message.content);
    const normalizedData = normalizeResumeData(aiOutput);

    res.json(normalizedData);
  } catch (err) {
    console.error('AI Parsing Error:', err);
    res.status(500).json({ message: 'Failed to parse resume using AI', error: err.message });
  }
};

module.exports = { improveText, calculateAtsScore, parseResume };
