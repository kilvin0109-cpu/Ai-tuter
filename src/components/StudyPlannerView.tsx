import React, { useState } from 'react';
import {
  Calendar,
  Sparkles,
  Clock,
  CheckCircle2,
  Circle,
  BookOpen,
  Target,
  RefreshCw,
  Lightbulb,
} from 'lucide-react';
import { StudyPlan } from '../types';

export const StudyPlannerView: React.FC = () => {
  const [goals, setGoals] = useState('Score 90%+ in Midterm Calculus & Physics Exams');
  const [hours, setHours] = useState(3);
  const [examDaysAway, setExamDaysAway] = useState(14);
  const [loading, setLoading] = useState(false);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null);

  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/generate-study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goals,
          targetHoursPerDay: hours,
          subjects: ['Mathematics', 'Physics', 'Computer Science'],
          examDaysAway,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate study plan.');

      setStudyPlan(data.plan);
    } catch (err: any) {
      alert(`Error generating plan: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskComplete = (idx: number) => {
    if (!studyPlan) return;
    const updated = { ...studyPlan };
    updated.dailyFocus[idx].completed = !updated.dailyFocus[idx].completed;
    setStudyPlan(updated);
  };

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 rounded-3xl p-6 text-white shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>AI-Powered Spaced Repetition Schedule</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">Personalized AI Study Planner</h2>
        <p className="text-xs text-blue-100/90 max-w-2xl">
          Set your exam date and daily study targets. Gemini creates a day-by-day milestone plan balanced across video lectures, quizzes, and revision.
        </p>
      </div>

      {/* Generator Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              Your Primary Academic Goal
            </label>
            <input
              type="text"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Hours/Day
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Exam Days Away
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={examDaysAway}
                onChange={(e) => setExamDaysAway(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleGeneratePlan}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>{loading ? 'Building Personalized Study Plan...' : 'Generate AI Study Schedule'}</span>
        </button>
      </div>

      {/* Generated Plan View */}
      {studyPlan ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              {studyPlan.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">{studyPlan.summary}</p>

            {/* Key Tips */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Key AI Study Tips
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {studyPlan.keyTips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-200 flex items-start space-x-2"
                  >
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Daily Tasks List */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Daily Milestone Schedule ({studyPlan.dailyFocus.length} Days)</span>
            </h4>

            <div className="space-y-2">
              {studyPlan.dailyFocus.map((task, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleTaskComplete(idx)}
                  className={`p-4 rounded-2xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                    task.completed
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 line-through opacity-75'
                      : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="pt-0.5">
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-blue-600 dark:text-blue-400">
                          Day {task.day}:
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {task.subject} - {task.topic}
                        </span>
                      </div>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5">{task.milestone}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 text-[10px] font-bold">
                    <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300 flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{task.estimatedMinutes}m</span>
                    </span>
                    <span className="capitalize bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-lg">
                      {task.taskType}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
            Click "Generate AI Study Schedule" to build your custom milestone roadmap!
          </p>
        </div>
      )}
    </div>
  );
};
