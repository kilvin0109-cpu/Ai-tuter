import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileDeviceFrame } from './components/MobileDeviceFrame';
import { DashboardView } from './components/DashboardView';
import { SubjectsView } from './components/SubjectsView';
import { AiChatTutorView } from './components/AiChatTutorView';
import { HomeworkSolverView } from './components/HomeworkSolverView';
import { QuizView } from './components/QuizView';
import { FlashcardsView } from './components/FlashcardsView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { AssignmentsView } from './components/AssignmentsView';
import { TeacherDashboardView } from './components/TeacherDashboardView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { DeveloperDocsView } from './components/DeveloperDocsView';
import {
  INITIAL_USER,
  SUBJECTS_DATA,
  MOCK_LESSONS,
  MOCK_QUIZZES,
  MOCK_FLASHCARDS,
  MOCK_ASSIGNMENTS,
  MOCK_NOTIFICATIONS,
} from './data/mockData';
import { UserProfile, UserRole, Lesson, Quiz, AppNotification } from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileFrameMode, setIsMobileFrameMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | undefined>(undefined);

  const [subjects, setSubjects] = useState(SUBJECTS_DATA);
  const [lessons, setLessons] = useState(MOCK_LESSONS);
  const [quizzes, setQuizzes] = useState(MOCK_QUIZZES);
  const [flashcards, setFlashcards] = useState(MOCK_FLASHCARDS);
  const [assignments, setAssignments] = useState(MOCK_ASSIGNMENTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(MOCK_NOTIFICATIONS);

  // Sync dark class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleRoleChange = (role: UserRole) => {
    setUser((prev) => ({ ...prev, role }));
    if (role === 'teacher') setActiveTab('teacher');
    else if (role === 'admin') setActiveTab('admin');
    else setActiveTab('dashboard');
  };

  const handleNavigateTab = (tab: string, subjectId?: string) => {
    setActiveTab(tab);
    if (subjectId) setSelectedSubjectId(subjectId);
  };

  const handleBookmarkLesson = (lessonId: string) => {
    setLessons((prev) =>
      prev.map((l) => (l.id === lessonId ? { ...l, bookmarked: !l.bookmarked } : l))
    );
  };

  const handleCompleteLesson = (lessonId: string) => {
    setLessons((prev) =>
      prev.map((l) => (l.id === lessonId ? { ...l, completed: true } : l))
    );
    setUser((prev) => ({ ...prev, points: prev.points + 50 }));
  };

  const handleQuizComplete = (quizId: string, scorePercentage: number) => {
    setQuizzes((prev) =>
      prev.map((q) => (q.id === quizId ? { ...q, userScore: scorePercentage } : q))
    );
    setUser((prev) => ({ ...prev, points: prev.points + Math.round(scorePercentage * 0.8) }));
  };

  const handleAddLesson = (newLesson: Lesson) => {
    setLessons((prev) => [newLesson, ...prev]);
  };

  const handleAddQuiz = (newQuiz: Quiz) => {
    setQuizzes((prev) => [newQuiz, ...prev]);
  };

  const handleSendAnnouncement = (title: string, message: string) => {
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}`,
      title: `📢 ${title}`,
      message,
      timestamp: 'Just now',
      read: false,
      type: 'announcement',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleAssignmentSubmit = (assignmentId: string, solutionText: string) => {
    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, status: 'submitted' } : a))
    );
  };

  // Render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            user={user}
            subjects={subjects}
            assignments={assignments}
            onNavigateTab={handleNavigateTab}
          />
        );
      case 'subjects':
        return (
          <SubjectsView
            subjects={subjects}
            lessons={lessons}
            selectedSubjectId={selectedSubjectId}
            onBookmarkLesson={handleBookmarkLesson}
            onCompleteLesson={handleCompleteLesson}
          />
        );
      case 'ai_chat':
        return <AiChatTutorView currentSubject={selectedSubjectId || 'General'} />;
      case 'homework_solver':
        return <HomeworkSolverView />;
      case 'quizzes':
        return <QuizView quizzes={quizzes} onQuizComplete={handleQuizComplete} />;
      case 'flashcards':
        return <FlashcardsView flashcards={flashcards} />;
      case 'study_planner':
        return <StudyPlannerView />;
      case 'assignments':
        return (
          <AssignmentsView
            assignments={assignments}
            onSubmitAssignment={handleAssignmentSubmit}
          />
        );
      case 'badges':
        return (
          <DashboardView
            user={user}
            subjects={subjects}
            assignments={assignments}
            onNavigateTab={handleNavigateTab}
          />
        );
      case 'teacher':
        return (
          <TeacherDashboardView
            onAddLesson={handleAddLesson}
            onAddQuiz={handleAddQuiz}
            onSendAnnouncement={handleSendAnnouncement}
          />
        );
      case 'admin':
        return <AdminDashboardView />;
      case 'developer_docs':
        return <DeveloperDocsView />;
      default:
        return (
          <DashboardView
            user={user}
            subjects={subjects}
            assignments={assignments}
            onNavigateTab={handleNavigateTab}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Header */}
      <Header
        user={user}
        onRoleChange={handleRoleChange}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        isMobileFrameMode={isMobileFrameMode}
        onToggleMobileFrameMode={() => setIsMobileFrameMode(!isMobileFrameMode)}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onNavigateTab={handleNavigateTab}
      />

      {/* Main Container */}
      {isMobileFrameMode ? (
        /* Mobile Device Phone Simulator View */
        <MobileDeviceFrame activeTab={activeTab} onTabChange={handleNavigateTab}>
          {renderTabContent()}
        </MobileDeviceFrame>
      ) : (
        /* Standard Web Desktop Layout */
        <div className="flex-1 flex max-w-7xl w-full mx-auto">
          <Sidebar
            activeTab={activeTab}
            onTabChange={handleNavigateTab}
            userRole={user.role}
          />
          <main className="flex-1 overflow-x-hidden">{renderTabContent()}</main>
        </div>
      )}
    </div>
  );
}
