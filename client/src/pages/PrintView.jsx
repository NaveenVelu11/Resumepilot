import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { templateMap } from '../templates';
import { normalizeResume } from '../utils/normalizeResume';
import { useSelector } from 'react-redux';

// Isolated print renderer — bypasses ResumePreview wrapper entirely
function PrintTemplate({ resume }) {
  const globalStyle = useSelector(s => s.style);
  const data = normalizeResume(resume);
  const style = { ...globalStyle, primaryColor: globalStyle.primaryColor || resume.themeColor || '#6366f1' };
  const templateKey = resume.template || 'modernPro';
  const Template = templateMap[templateKey] || templateMap['modernPro'];
  return <Template data={data} style={style} />;
}

export default function PrintView() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [resume, setResume] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        const token = searchParams.get('token');
        const res = await axios.get(`http://localhost:5000/api/resumes/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setResume(res.data);
      } catch (err) {
        console.error('Failed to load resume:', err);
      }
    };

    load();
  }, [id, searchParams]);

  useEffect(() => {
    if (!resume) return;

    const signalReady = async () => {
      // 1. Wait for fonts
      await document.fonts.ready;

      // 2. Wait for all images
      const images = Array.from(document.querySelectorAll('img'));
      await Promise.all(images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => { img.onload = resolve; img.onerror = resolve; });
      }));

      // 3. Two rAF cycles for full layout + paint stabilization
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      // 4. Extra 500ms buffer for deferred layout (color-mix, custom fonts, etc.)
      await new Promise(resolve => setTimeout(resolve, 500));

      setReady(true);
      window.resumeDataLoaded = true;
      console.log('--- PRINT READY ---');
    };

    signalReady();
  }, [resume]);

  if (!resume) return <div style={{ width: '794px', height: '1123px', background: 'white' }} />;

  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: white !important;
          width: 794px !important;
          overflow: hidden !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        @page { size: 210mm 297mm; margin: 0; }
      `}</style>
      <div style={{ width: '794px', background: 'white', overflow: 'visible' }}>
        {resume && <PrintTemplate resume={resume} />}
      </div>
    </>
  );
}
