import React, { useState } from 'react';
import {
  HelpCircle,
  Sparkles,
  Camera,
  Upload,
  CheckCircle2,
  FileText,
  Calculator,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const SAMPLE_PROBLEMS = [
  {
    subject: 'Mathematics',
    problem: 'Solve for x: 3x^2 - 12x + 9 = 0 using the quadratic formula.',
  },
  {
    subject: 'Physics',
    problem: 'A car accelerates from rest at 4 m/s² for 5 seconds. What is its final velocity and total distance covered?',
  },
  {
    subject: 'Chemistry',
    problem: 'Balance the chemical reaction equation: C3H8 + O2 -> CO2 + H2O and state the combustion reaction stoichiometry.',
  },
  {
    subject: 'Computer Science',
    problem: 'Write a recursive Python function to calculate the Fibonacci sequence for n terms.',
  },
];

export const HomeworkSolverView: React.FC = () => {
  const [problemText, setProblemText] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleSolve = async () => {
    if (!problemText.trim() && !imagePreview) return;
    setLoading(true);
    setSolution(null);

    try {
      const res = await fetch('/api/ai/solve-homework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: problemText,
          subject: selectedSubject,
          imageBase64: imagePreview,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to solve problem.');

      setSolution(data.solution);
    } catch (err: any) {
      console.error('Homework solver error:', err);
      setSolution(`⚠️ Error solving problem: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-700 to-purple-800 rounded-3xl p-6 text-white shadow-xl space-y-2">
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Step-by-Step AI Problem Breakdown</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">AI Homework Helper & Math Solver</h2>
        <p className="text-xs text-indigo-100/90 max-w-2xl">
          Paste any complex math equation, physics problem, or chemistry reaction. Our AI breaks down every step, highlights formulas, and generates bonus practice problems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Problem Input & Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              1. Select Subject
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Computer Science">Computer Science</option>
              <option value="English">English</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block mb-2">
              2. Describe Problem or Snap Photo
            </label>
            <textarea
              rows={4}
              placeholder="Type or paste your math equation, physics question, or story problem here..."
              value={problemText}
              onChange={(e) => setProblemText(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Image Upload Box */}
          <div>
            <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
              Optional Image Attachment
            </label>
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-3 text-center hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
              <input
                type="file"
                accept="image/*"
                id="photo-upload"
                onChange={handleImageUpload}
                className="hidden"
              />
              <label htmlFor="photo-upload" className="cursor-pointer flex items-center justify-center space-x-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <Camera className="w-4 h-4" />
                <span>Upload Problem Image or Screenshot</span>
              </label>
              {imagePreview && (
                <div className="mt-2 relative inline-block">
                  <img src={imagePreview} alt="Preview" className="h-20 rounded-lg object-cover border" />
                  <button
                    onClick={() => setImagePreview(null)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 text-[10px]"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sample Preset Buttons */}
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Try Sample Questions
            </p>
            <div className="space-y-1.5">
              {SAMPLE_PROBLEMS.map((sp, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedSubject(sp.subject);
                    setProblemText(sp.problem);
                  }}
                  className="w-full text-left p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 transition-colors line-clamp-1"
                >
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1">
                    [{sp.subject}]
                  </span>
                  {sp.problem}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSolve}
            disabled={(!problemText.trim() && !imagePreview) || loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs sm:text-sm py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <Sparkles className="w-4 h-4 animate-spin" />
            ) : (
              <Calculator className="w-4 h-4" />
            )}
            <span>{loading ? 'Analyzing & Solving Step-by-Step...' : 'Solve Problem Now'}</span>
          </button>
        </div>

        {/* Right Column: AI Solution Breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>AI Step-by-Step Solution</span>
              </h3>

              {solution && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(solution);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-xs text-slate-400 hover:text-indigo-600 flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              )}
            </div>

            {solution ? (
              <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed overflow-y-auto max-h-[480px] pr-2">
                <ReactMarkdown>{solution}</ReactMarkdown>
              </div>
            ) : (
              <div className="text-center py-16 text-slate-400 space-y-2">
                <HelpCircle className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
                <p className="text-xs font-semibold">
                  No problem submitted yet. Type a question on the left or select a sample question!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
