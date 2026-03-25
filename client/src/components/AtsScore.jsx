import { useState } from 'react';
import api from '../services/api';

const scoreColor = (s) => s >= 80 ? 'text-green-600' : s >= 50 ? 'text-yellow-600' : 'text-red-500';
const barColor = (s) => s >= 80 ? 'bg-green-500' : s >= 50 ? 'bg-yellow-500' : 'bg-red-500';

export default function AtsScore({ resumeData }) {
  const [score, setScore] = useState(resumeData?.atsScore || 0);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/ats-score', { resumeData });
      setScore(res.data.score);
      setFeedback(res.data.feedback);
      setOpen(true);
    } catch { /* silent */ }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 flex-1">
        <span className="text-xs text-gray-500 whitespace-nowrap">ATS Score</span>
        <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all duration-500 ${barColor(score)}`} style={{ width: `${score}%` }} />
        </div>
        <span className={`text-xs font-bold ${scoreColor(score)}`}>{score}%</span>
      </div>
      <button onClick={analyze} disabled={loading}
        className="text-xs text-indigo-600 hover:underline whitespace-nowrap disabled:opacity-50">
        {loading ? 'Analyzing...' : 'Analyze'}
      </button>
      {open && feedback.length > 0 && (
        <div className="absolute bottom-12 right-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-4 w-72 z-50">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-sm">ATS Feedback</span>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
          </div>
          <ul className="space-y-1.5">
            {feedback.map((f, i) => (
              <li key={i} className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-1.5">
                <span className="text-yellow-500 mt-0.5">⚠</span> {f}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
