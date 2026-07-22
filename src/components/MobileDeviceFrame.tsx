import React from 'react';
import { Wifi, Battery, Signal, Home, Sparkles, BookOpen, Bot, FileQuestion, User } from 'lucide-react';

interface MobileDeviceFrameProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const MobileDeviceFrame: React.FC<MobileDeviceFrameProps> = ({
  children,
  activeTab,
  onTabChange,
}) => {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const mobileNavs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'subjects', label: 'Lessons', icon: BookOpen },
    { id: 'ai_chat', label: 'AI Tutor', icon: Bot, highlight: true },
    { id: 'quizzes', label: 'Quizzes', icon: FileQuestion },
    { id: 'badges', label: 'Profile', icon: User },
  ];

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-80px)] py-6 bg-slate-900/90 dark:bg-black/95 px-2">
      {/* Mobile Device Frame */}
      <div className="relative w-[390px] h-[780px] bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-700/80 shadow-blue-500/10 flex flex-col overflow-hidden">
        {/* Hardware Notch / Dynamic Island */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-between px-2">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700" />
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
        </div>

        {/* Status Bar */}
        <div className="h-8 w-full bg-white dark:bg-slate-900 flex items-center justify-between px-6 pt-1 text-slate-800 dark:text-slate-200 text-xs font-semibold shrink-0 select-none z-40 rounded-t-[38px]">
          <span>{currentTime}</span>
          <div className="flex items-center space-x-1.5">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
          </div>
        </div>

        {/* Scrollable Screen Content */}
        <div className="flex-1 bg-slate-50 dark:bg-slate-950 overflow-y-auto relative custom-scrollbar">
          {children}
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <div className="h-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around px-2 shrink-0 z-40 rounded-b-[38px]">
          {mobileNavs.map((nav) => {
            const Icon = nav.icon;
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => onTabChange(nav.id)}
                className={`flex flex-col items-center justify-center space-y-0.5 transition-all ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400 font-bold scale-105'
                    : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {nav.highlight && (
                    <span className="absolute -top-1 -right-1.5 w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
                  )}
                </div>
                <span className="text-[10px]">{nav.label}</span>
              </button>
            );
          })}
        </div>

        {/* iOS Home Indicator Bar */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-400/50 dark:bg-slate-600 rounded-full z-50 pointer-events-none" />
      </div>
    </div>
  );
};
