export type UserRole = 'student' | 'teacher' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  grade?: string;
  studyStreak: number;
  points: number;
  level: number;
  badges: string[];
  bookmarkedLessons: string[];
  completedQuizzes: string[];
  phone?: string;
}

export interface Subject {
  id: string;
  title: string;
  code: string;
  icon: string; // Lucide icon name
  color: string;
  description: string;
  totalLessons: number;
  totalQuizzes: number;
  progressPercentage: number;
  bannerImage: string;
  category: 'STEM' | 'Humanities' | 'Languages' | 'Technology';
}

export interface Lesson {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  durationMinutes: number;
  videoUrl?: string;
  pdfUrl?: string;
  topics: string[];
  completed: boolean;
  bookmarked: boolean;
  order: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questions: QuizQuestion[];
  userScore?: number;
}

export interface Assignment {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  dueDate: string;
  totalPoints: number;
  status: 'pending' | 'submitted' | 'graded';
  grade?: number;
  teacherFeedback?: string;
  submittedFileUrl?: string;
}

export interface Flashcard {
  id: string;
  subjectId: string;
  topic: string;
  front: string;
  back: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  masteryLevel?: number; // 0 to 100
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'announcement' | 'quiz' | 'assignment' | 'streak';
  linkTab?: string;
}

export interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: 'streak' | 'quiz' | 'ai' | 'mastery';
}

export interface StudyPlanTask {
  day: number;
  subject: string;
  topic: string;
  estimatedMinutes: number;
  taskType: 'video' | 'quiz' | 'flashcard' | 'practice';
  milestone: string;
  completed?: boolean;
}

export interface StudyPlan {
  title: string;
  summary: string;
  dailyFocus: StudyPlanTask[];
  keyTips: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'teacher';
  content: string;
  timestamp: string;
  subjectContext?: string;
  codeSnippet?: string;
  steps?: string[];
  isMathSolution?: boolean;
}
