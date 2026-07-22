import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Bot,
  HelpCircle,
  FileQuestion,
  Layers,
  Calendar,
  FileCheck2,
  Award,
  Users,
  ShieldAlert,
  Code2,
  Sparkles,
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, userRole }) => {
  const studentNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'subjects', label: 'Subjects & Lessons', icon: BookOpen },
    { id: 'ai_chat', label: 'AI Chat Tutor', icon: Bot, badge: 'Gemini' },
    { id: 'homework_solver', label: 'Homework Solver', icon: HelpCircle, badge: 'AI' },
    { id: 'quizzes', label: 'Quizzes & Tests', icon: FileQuestion },
    { id: 'flashcards', label: '3D Flashcards', icon: Layers },
    { id: 'study_planner', label: 'AI Study Planner', icon: Calendar },
    { id: 'assignments', label: 'Assignments', icon: FileCheck2 },
    { id: 'badges', label: 'Badges & Streaks', icon: Award },
  ];

  const teacherNavItems = [
    { id: 'teacher', label: 'Teacher Portal', icon: Users, badge: 'Teacher' },
  ];

  const adminNavItems = [
    { id: 'admin', label: 'Admin Console', icon: ShieldAlert, badge: 'Admin' },
  ];

  const devNavItems = [
    { id: 'developer_docs', label: 'Flutter & Firebase Code', icon: Code2, badge: 'Docs' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between shrink-0 min-h-[calc(100vh-61px)] p-3 transition-colors">
      <div className="space-y-6">
        {/* Student Navigation Section */}
        <div>
          <p className="px-3 text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-2">
            Student Learning
          </p>
          <nav className="space-y-1">
            {studentNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-blue-500 text-white'
                          : 'bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Teacher Section */}
        {(userRole === 'teacher' || userRole === 'admin') && (
          <div>
            <p className="px-3 text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-2">
              Teaching Hub
            </p>
            <nav className="space-y-1">
              {teacherNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Admin Section */}
        {userRole === 'admin' && (
          <div>
            <p className="px-3 text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-2">
              Administration
            </p>
            <nav className="space-y-1">
              {adminNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-rose-600 text-white shadow-md shadow-rose-500/20'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Developer & Firebase Resources Section */}
        <div>
          <p className="px-3 text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-2">
            Flutter Codebase & Schema
          </p>
          <nav className="space-y-1">
            {devNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-md'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white dark:text-slate-900' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 px-1.5 py-0.5 rounded">
                    PRO
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Banner */}
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800/80 dark:to-slate-800/40 p-3 rounded-2xl border border-blue-100 dark:border-slate-700 text-center">
          <div className="flex items-center justify-center space-x-1 text-blue-600 dark:text-blue-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">Gemini 3.6 Flash</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
            AI Tutor active & ready to assist with homework.
          </p>
        </div>
      </div>
    </aside>
  );
};
