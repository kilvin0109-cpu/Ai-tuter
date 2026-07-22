import React from 'react';
import {
  Flame,
  Sparkles,
  BookOpen,
  HelpCircle,
  FileQuestion,
  Layers,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Award,
  Calendar,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { UserProfile, Subject, Assignment } from '../types';

interface DashboardViewProps {
  user: UserProfile;
  subjects: Subject[];
  assignments: Assignment[];
  onNavigateTab: (tab: string, subjectId?: string) => void;
}

const WEEKLY_STUDY_DATA = [
  { day: 'Mon', hours: 1.8, quizScore: 85 },
  { day: 'Tue', hours: 2.5, quizScore: 92 },
  { day: 'Wed', hours: 1.2, quizScore: 78 },
  { day: 'Thu', hours: 3.1, quizScore: 95 },
  { day: 'Fri', hours: 2.8, quizScore: 88 },
  { day: 'Sat', hours: 4.0, quizScore: 98 },
  { day: 'Sun', hours: 2.2, quizScore: 90 },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  subjects,
  assignments,
  onNavigateTab,
}) => {
  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 text-white p-6 sm:p-8 shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-blue-100 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Grade: {user.grade || '11th Grade'} • Level {user.level} Student</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user.name}! 👋
            </h2>
            <p className="text-sm text-blue-100/90 max-w-xl">
              You are on a <span className="font-bold text-amber-300">{user.studyStreak}-Day Study Streak</span>!
              Ask your AI Tutor anything, solve math homework, or practice daily quizzes to keep your streak going.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('ai_chat')}
              className="bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-lg transition-all flex items-center space-x-2 border border-blue-100"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Launch AI Tutor</span>
            </button>
            <button
              onClick={() => onNavigateTab('homework_solver')}
              className="bg-blue-800/60 hover:bg-blue-800/80 text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-2xl border border-white/20 transition-all flex items-center space-x-2"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Solve Math</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Launch Tools Grid */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center space-x-2">
          <span>AI Learning Toolkit</span>
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
            Powered by Gemini
          </span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div
            onClick={() => onNavigateTab('ai_chat')}
            className="group p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">AI Chat Tutor</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
              Ask questions & get simple explanations
            </p>
          </div>

          <div
            onClick={() => onNavigateTab('homework_solver')}
            className="group p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/50 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Homework Helper</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
              Step-by-step Math & Science solver
            </p>
          </div>

          <div
            onClick={() => onNavigateTab('quizzes')}
            className="group p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <FileQuestion className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Daily AI Quizzes</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
              Generate custom subject practice tests
            </p>
          </div>

          <div
            onClick={() => onNavigateTab('flashcards')}
            className="group p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/50 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">3D Flashcards</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
              Fast spaced-repetition revision
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Subjects Progress & Weekly Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subjects Progress Column (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>Enrolled Subjects & Progress</span>
            </h3>
            <button
              onClick={() => onNavigateTab('subjects')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
            >
              <span>View All ({subjects.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {subjects.map((subj) => (
              <div
                key={subj.id}
                onClick={() => onNavigateTab('subjects', subj.id)}
                className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-700 shadow-sm transition-all cursor-pointer space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-xl ${subj.color} flex items-center justify-center font-bold text-sm`}>
                      {subj.code.slice(0, 3)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {subj.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {subj.totalLessons} Lessons • {subj.totalQuizzes} Quizzes
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {subj.progressPercentage}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${subj.progressPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics & Streak Summary Column */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>Weekly Study Hours</span>
          </h3>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">This Week Total</p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white">17.8 Hours</p>
              </div>
              <div className="flex items-center space-x-1 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full text-xs font-bold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+14.2%</span>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-44 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY_STUDY_DATA}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#94A3B8" fontSize={10} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px',
                      border: 'none',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    stroke="#2563EB"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorHours)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Assignments Quick List */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  <span>Upcoming Assignments</span>
                </span>
              </div>
              <div className="space-y-2">
                {assignments.slice(0, 2).map((a) => (
                  <div
                    key={a.id}
                    onClick={() => onNavigateTab('assignments')}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs cursor-pointer transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{a.title}</p>
                      <p className="text-[10px] text-slate-400">Due: {a.dueDate}</p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 capitalize">
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
