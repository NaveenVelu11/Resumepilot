const puppeteer = require('puppeteer');
const Resume = require('../models/Resume');

const generateResumeHTML = (resume) => {
  const { personalInfo: p = {}, education = [], experience = [], skills = [], projects = [], themeColor = '#6366f1' } = resume;

  const templates = {
    modern: `
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', sans-serif; color: #1f2937; font-size: 13px; }
        .header { background: ${themeColor}; color: white; padding: 28px 32px; }
        .header h1 { font-size: 26px; font-weight: 700; }
        .header p { opacity: 0.9; margin-top: 4px; font-size: 13px; }
        .contact { display: flex; gap: 16px; margin-top: 8px; font-size: 12px; flex-wrap: wrap; }
        .body { padding: 24px 32px; display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .section { margin-bottom: 20px; }
        .section-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: ${themeColor}; border-bottom: 2px solid ${themeColor}; padding-bottom: 4px; margin-bottom: 12px; }
        .item { margin-bottom: 12px; }
        .item-header { display: flex; justify-content: space-between; align-items: flex-start; }
        .item-title { font-weight: 600; font-size: 13px; }
        .item-sub { color: #6b7280; font-size: 12px; }
        .item-date { color: #9ca3af; font-size: 11px; white-space: nowrap; }
        ul { padding-left: 16px; margin-top: 6px; }
        li { margin-bottom: 3px; line-height: 1.5; }
        .skill-tag { display: inline-block; background: #f3f4f6; padding: 3px 10px; border-radius: 12px; font-size: 11px; margin: 2px; }
        .summary { line-height: 1.6; color: #374151; }
      </style>
      <div class="header">
        <h1>${p.firstName || ''} ${p.lastName || ''}</h1>
        <p>${p.location || ''}</p>
        <div class="contact">
          ${p.email ? `<span>✉ ${p.email}</span>` : ''}
          ${p.phone ? `<span>📞 ${p.phone}</span>` : ''}
          ${p.linkedin ? `<span>🔗 ${p.linkedin}</span>` : ''}
          ${p.website ? `<span>🌐 ${p.website}</span>` : ''}
        </div>
      </div>
      <div class="body">
        <div class="main">
          ${p.summary ? `<div class="section"><div class="section-title">Summary</div><p class="summary">${p.summary}</p></div>` : ''}
          ${experience.length ? `<div class="section"><div class="section-title">Experience</div>${experience.map(e => `
            <div class="item">
              <div class="item-header"><span class="item-title">${e.position}</span><span class="item-date">${e.startDate} – ${e.current ? 'Present' : e.endDate}</span></div>
              <div class="item-sub">${e.company}${e.location ? ` · ${e.location}` : ''}</div>
              ${e.bullets?.length ? `<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
            </div>`).join('')}</div>` : ''}
          ${projects.length ? `<div class="section"><div class="section-title">Projects</div>${projects.map(pr => `
            <div class="item">
              <div class="item-header"><span class="item-title">${pr.name}</span></div>
              <p style="margin-top:4px;line-height:1.5">${pr.description || ''}</p>
              ${pr.technologies?.length ? `<div style="margin-top:4px">${pr.technologies.map(t => `<span class="skill-tag">${t}</span>`).join('')}</div>` : ''}
            </div>`).join('')}</div>` : ''}
        </div>
        <div class="sidebar">
          ${education.length ? `<div class="section"><div class="section-title">Education</div>${education.map(e => `
            <div class="item">
              <div class="item-title">${e.degree} ${e.field ? `in ${e.field}` : ''}</div>
              <div class="item-sub">${e.school}</div>
              <div class="item-date">${e.startDate} – ${e.endDate}</div>
              ${e.gpa ? `<div class="item-sub">GPA: ${e.gpa}</div>` : ''}
            </div>`).join('')}</div>` : ''}
          ${skills.length ? `<div class="section"><div class="section-title">Skills</div>${skills.map(s => `
            <div class="item">
              ${s.category ? `<div class="item-sub" style="margin-bottom:4px;font-weight:600">${s.category}</div>` : ''}
              <div>${s.items?.map(i => `<span class="skill-tag">${i}</span>`).join('') || ''}</div>
            </div>`).join('')}</div>` : ''}
        </div>
      </div>`,

    classic: `
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Times New Roman', serif; color: #1a1a1a; font-size: 13px; padding: 32px; }
        h1 { font-size: 24px; text-align: center; letter-spacing: 2px; text-transform: uppercase; }
        .contact { text-align: center; margin: 8px 0 20px; color: #555; font-size: 12px; }
        .section-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; border-bottom: 1px solid #1a1a1a; padding-bottom: 3px; margin: 16px 0 10px; }
        .item { margin-bottom: 10px; }
        .item-header { display: flex; justify-content: space-between; }
        .item-title { font-weight: 700; }
        .item-sub { font-style: italic; color: #555; font-size: 12px; }
        ul { padding-left: 18px; margin-top: 4px; }
        li { margin-bottom: 2px; line-height: 1.5; }
        .skills-list { line-height: 1.8; }
      </style>
      <h1>${p.firstName || ''} ${p.lastName || ''}</h1>
      <div class="contact">${[p.email, p.phone, p.location, p.linkedin].filter(Boolean).join(' | ')}</div>
      ${p.summary ? `<div class="section-title">Professional Summary</div><p style="line-height:1.6">${p.summary}</p>` : ''}
      ${experience.length ? `<div class="section-title">Experience</div>${experience.map(e => `
        <div class="item">
          <div class="item-header"><span class="item-title">${e.position}</span><span>${e.startDate} – ${e.current ? 'Present' : e.endDate}</span></div>
          <div class="item-sub">${e.company}${e.location ? `, ${e.location}` : ''}</div>
          ${e.bullets?.length ? `<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
        </div>`).join('')}` : ''}
      ${education.length ? `<div class="section-title">Education</div>${education.map(e => `
        <div class="item">
          <div class="item-header"><span class="item-title">${e.degree}${e.field ? ` in ${e.field}` : ''}</span><span>${e.startDate} – ${e.endDate}</span></div>
          <div class="item-sub">${e.school}${e.gpa ? ` · GPA: ${e.gpa}` : ''}</div>
        </div>`).join('')}` : ''}
      ${skills.length ? `<div class="section-title">Skills</div><div class="skills-list">${skills.map(s => `<strong>${s.category}:</strong> ${s.items?.join(', ')}`).join('<br>')}</div>` : ''}`,

    minimal: `
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', 'Helvetica', sans-serif; color: #111; font-size: 12.5px; padding: 36px 40px; }
        h1 { font-size: 22px; font-weight: 300; letter-spacing: 3px; text-transform: uppercase; color: ${themeColor}; }
        .tagline { color: #888; font-size: 12px; margin: 4px 0 6px; }
        .contact { font-size: 11px; color: #666; margin-bottom: 24px; }
        .contact span { margin-right: 12px; }
        .section { margin-bottom: 18px; }
        .section-title { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: ${themeColor}; margin-bottom: 10px; }
        .item { margin-bottom: 10px; padding-left: 12px; border-left: 2px solid #e5e7eb; }
        .item-header { display: flex; justify-content: space-between; }
        .item-title { font-weight: 600; font-size: 13px; }
        .item-sub { color: #6b7280; font-size: 11px; margin-top: 1px; }
        .item-date { color: #9ca3af; font-size: 11px; }
        ul { padding-left: 14px; margin-top: 5px; }
        li { margin-bottom: 3px; line-height: 1.5; color: #374151; }
        .skill-chip { display: inline-block; border: 1px solid #e5e7eb; padding: 2px 8px; border-radius: 4px; font-size: 11px; margin: 2px; }
      </style>
      <h1>${p.firstName || ''} ${p.lastName || ''}</h1>
      <div class="contact">
        ${[p.email, p.phone, p.location, p.website].filter(Boolean).map(v => `<span>${v}</span>`).join('')}
      </div>
      ${p.summary ? `<div class="section"><div class="section-title">About</div><p style="line-height:1.7;color:#374151">${p.summary}</p></div>` : ''}
      ${experience.length ? `<div class="section"><div class="section-title">Experience</div>${experience.map(e => `
        <div class="item">
          <div class="item-header"><span class="item-title">${e.position}</span><span class="item-date">${e.startDate} – ${e.current ? 'Present' : e.endDate}</span></div>
          <div class="item-sub">${e.company}</div>
          ${e.bullets?.length ? `<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
        </div>`).join('')}</div>` : ''}
      ${education.length ? `<div class="section"><div class="section-title">Education</div>${education.map(e => `
        <div class="item">
          <div class="item-header"><span class="item-title">${e.school}</span><span class="item-date">${e.endDate}</span></div>
          <div class="item-sub">${e.degree}${e.field ? ` · ${e.field}` : ''}</div>
        </div>`).join('')}</div>` : ''}
      ${skills.length ? `<div class="section"><div class="section-title">Skills</div>${skills.map(s => `<div style="margin-bottom:6px">${s.category ? `<span style="font-size:11px;color:#6b7280;display:block;margin-bottom:3px">${s.category}</span>` : ''}${s.items?.map(i => `<span class="skill-chip">${i}</span>`).join('') || ''}</div>`).join('')}</div>` : ''}`,
  };

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Resume</title></head><body>${templates[resume.template] || templates.modern}</body></html>`;
};

const exportPDF = async (req, res, next) => {
  let browser;
  try {
    console.log(`Starting PDF generation for Resume ID: ${req.params.id}, User ID: ${req.user?._id}`);
    let resume;
    try {
      resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    } catch (dbErr) {
      console.error('Database Query Error:', dbErr);
      return res.status(500).json({ message: 'Database query failed', error: dbErr.message });
    }

    if (!resume) {
      console.warn(`Resume not found for ID: ${req.params.id} and User: ${req.user?._id}`);
      return res.status(404).json({ message: 'Resume not found' });
    }

    console.log('Resume found, launching Puppeteer...');

    browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--font-render-hinting=none'
      ]
    });

    const page = await browser.newPage();

    // Set viewport to exact A4 width at 96dpi: 210mm = 794px
    await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1 });

    // Redirect console messages to backend terminal
    page.on('console', msg => console.log('PRINT PAGE LOG:', msg.text()));
    page.on('pageerror', err => console.error('PRINT PAGE ERROR:', err.message));

    const token = req.headers.authorization?.split(' ')[1];
    const frontendUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const printUrl = `${frontendUrl.replace(/\/$/, '')}/print/${resume._id}?token=${token}`;

    console.log(`Puppeteer navigating to: ${printUrl}`);

    await page.goto(printUrl, {
      waitUntil: 'networkidle0',
      timeout: 45000
    });

    // Wait for PrintView.jsx to set the custom ready flag (waits for fonts + images + layout)
    await page.waitForFunction('window.resumeDataLoaded === true', { timeout: 20000 });

    // Extra delay to ensure all deferred layouts are complete
    await new Promise(r => setTimeout(r, 1500));

    const pdf = await page.pdf({
      width: '210mm',
      height: '297mm',
      printBackground: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
      displayHeaderFooter: false
    });

    await browser.close();
    console.log('PDF generated successfully');

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${resume.title.replace(/\s+/g, '_')}.pdf"`,
      'Content-Length': pdf.length
    });
    
    res.send(pdf);
  } catch (err) {
    if (browser) await browser.close();
    console.error('--- PDF GENERATION FAILURE ---');
    console.error('Error Message:', err.message);
    console.error('Stack Trace:', err.stack);
    res.status(500).json({ 
      message: 'Failed to generate PDF', 
      error: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
};

module.exports = { exportPDF };
