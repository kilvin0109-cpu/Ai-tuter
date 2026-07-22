import { Subject, Lesson, Quiz, Assignment, Flashcard, BadgeItem, AppNotification, UserProfile } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_student_101',
  name: 'Alex Rivera',
  email: 'alex.rivera@student.edu',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  grade: '11th Grade',
  studyStreak: 12,
  points: 1450,
  level: 5,
  badges: ['badge_streak_7', 'badge_math_genius', 'badge_ai_explorer'],
  bookmarkedLessons: ['les_math_1', 'les_cs_2'],
  completedQuizzes: ['quiz_math_1'],
  phone: '+1 (555) 234-5678',
};

export const SUBJECTS_DATA: Subject[] = [
  {
    id: 'subj_math',
    title: 'Mathematics',
    code: 'MATH101',
    icon: 'Calculator',
    color: 'bg-blue-600 text-white',
    description: 'Master Algebra, Trigonometry, Differential Calculus, and Probability.',
    totalLessons: 18,
    totalQuizzes: 12,
    progressPercentage: 68,
    bannerImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600',
    category: 'STEM',
  },
  {
    id: 'subj_sci',
    title: 'Science',
    code: 'SCI201',
    icon: 'Atom',
    color: 'bg-emerald-600 text-white',
    description: 'Explore Physics mechanics, Chemistry reactions, and Cell Biology.',
    totalLessons: 22,
    totalQuizzes: 15,
    progressPercentage: 54,
    bannerImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600',
    category: 'STEM',
  },
  {
    id: 'subj_eng',
    title: 'English',
    code: 'ENG102',
    icon: 'BookOpen',
    color: 'bg-amber-600 text-white',
    description: 'Grammar mastery, essay composition, literature analysis, and vocabulary.',
    totalLessons: 14,
    totalQuizzes: 8,
    progressPercentage: 82,
    bannerImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600',
    category: 'Languages',
  },
  {
    id: 'subj_soc',
    title: 'Social Science',
    code: 'SOC105',
    icon: 'Globe',
    color: 'bg-purple-600 text-white',
    description: 'World history, geography, civics, economics, and world cultures.',
    totalLessons: 16,
    totalQuizzes: 10,
    progressPercentage: 40,
    bannerImage: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600',
    category: 'Humanities',
  },
  {
    id: 'subj_cs',
    title: 'Computer Science',
    code: 'CS301',
    icon: 'Code2',
    color: 'bg-indigo-600 text-white',
    description: 'Python programming, data structures, algorithm design, and AI fundamentals.',
    totalLessons: 20,
    totalQuizzes: 14,
    progressPercentage: 90,
    bannerImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    category: 'Technology',
  },
  {
    id: 'subj_gk',
    title: 'General Knowledge',
    code: 'GK100',
    icon: 'Compass',
    color: 'bg-rose-600 text-white',
    description: 'Current affairs, world trivia, space exploration, and scientific breakthroughs.',
    totalLessons: 10,
    totalQuizzes: 10,
    progressPercentage: 35,
    bannerImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    category: 'Humanities',
  },
];

export const MOCK_LESSONS: Lesson[] = [
  {
    id: 'les_math_1',
    subjectId: 'subj_math',
    title: 'Derivatives & Power Rule in Calculus',
    description: 'Learn how to differentiate polynomials using the Power Rule f\'(x) = n*x^(n-1) with interactive step breakdown.',
    durationMinutes: 24,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    topics: ['Limits', 'Derivatives', 'Power Rule', 'Tangents'],
    completed: true,
    bookmarked: true,
    order: 1,
  },
  {
    id: 'les_math_2',
    subjectId: 'subj_math',
    title: 'Trigonometric Identities & Equations',
    description: 'Deep dive into sine, cosine, tangent proofs, Pythagorean identities, and wave periodic graphs.',
    durationMinutes: 30,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    topics: ['Sine', 'Cosine', 'Identities', 'Waves'],
    completed: false,
    bookmarked: false,
    order: 2,
  },
  {
    id: 'les_sci_1',
    subjectId: 'subj_sci',
    title: 'Newton\'s Laws of Motion & Momentum',
    description: 'Explore inertial frames, force vectors, reaction forces, and conservation of linear momentum.',
    durationMinutes: 28,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    topics: ['Inertia', 'F=ma', 'Impulse', 'Free Body Diagrams'],
    completed: true,
    bookmarked: false,
    order: 1,
  },
  {
    id: 'les_cs_1',
    subjectId: 'subj_cs',
    title: 'Introduction to Algorithms & Big-O Notation',
    description: 'Understand time and space complexity, linear search vs binary search, and asymptotic bounds.',
    durationMinutes: 35,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    topics: ['Algorithms', 'Big-O', 'Sorting', 'Recursion'],
    completed: true,
    bookmarked: true,
    order: 1,
  },
];

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: 'quiz_math_1',
    subjectId: 'subj_math',
    title: 'Calculus Differentiation Daily Sprint',
    description: 'Test your understanding of derivative rules, chain rule, and rate of change.',
    durationMinutes: 10,
    totalQuestions: 4,
    difficulty: 'Medium',
    userScore: 100,
    questions: [
      {
        id: 'q1',
        question: 'What is the derivative of f(x) = 4x^3 - 5x + 7?',
        options: ['12x^2 - 5', '12x^3 - 5', '4x^2 - 5', '12x^2 + 7'],
        correctIndex: 0,
        explanation: 'Apply Power Rule d/dx(x^n) = n*x^(n-1). d/dx(4x^3) = 12x^2, d/dx(-5x) = -5, d/dx(7) = 0.',
      },
      {
        id: 'q2',
        question: 'What is d/dx(sin(x))?',
        options: ['-cos(x)', 'cos(x)', 'tan(x)', '-sin(x)'],
        correctIndex: 1,
        explanation: 'The derivative of sin(x) with respect to x is cos(x).',
      },
      {
        id: 'q3',
        question: 'What is the slope of the tangent line to f(x) = x^2 at x = 3?',
        options: ['3', '9', '6', '12'],
        correctIndex: 2,
        explanation: 'f\'(x) = 2x. Evaluating at x = 3 gives f\'(3) = 2(3) = 6.',
      },
      {
        id: 'q4',
        question: 'Which rule is used to differentiate f(x) = g(x) * h(x)?',
        options: ['Chain Rule', 'Quotient Rule', 'Product Rule', 'Power Rule'],
        correctIndex: 2,
        explanation: 'The Product Rule states d/dx[u*v] = u\'v + uv\'.',
      },
    ],
  },
  {
    id: 'quiz_cs_1',
    subjectId: 'subj_cs',
    title: 'Data Structures & Algorithms Challenge',
    description: 'Evaluate your knowledge on Arrays, Stacks, Queues, and Search complexities.',
    durationMinutes: 12,
    totalQuestions: 3,
    difficulty: 'Hard',
    questions: [
      {
        id: 'q_cs_1',
        question: 'What is the worst-case time complexity of Binary Search on a sorted array?',
        options: ['O(1)', 'O(N)', 'O(log N)', 'O(N^2)'],
        correctIndex: 2,
        explanation: 'Binary Search repeatedly halves the search interval, yielding logarithmic time O(log N).',
      },
      {
        id: 'q_cs_2',
        question: 'Which data structure operates on a Last-In, First-Out (LIFO) principle?',
        options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
        correctIndex: 1,
        explanation: 'A Stack uses LIFO behavior where elements are pushed and popped from the top.',
      },
      {
        id: 'q_cs_3',
        question: 'In Python, what is the time complexity of looking up a key in a hash dictionary?',
        options: ['O(1) average', 'O(N) average', 'O(log N)', 'O(N log N)'],
        correctIndex: 0,
        explanation: 'Hash tables allow average-case O(1) constant time key lookup.',
      },
    ],
  },
];

export const MOCK_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc_1',
    subjectId: 'subj_math',
    topic: 'Calculus',
    front: 'What is the Chain Rule formula?',
    back: 'd/dx [f(g(x))] = f\'(g(x)) * g\'(x)',
    category: 'Derivatives',
    difficulty: 'Medium',
    masteryLevel: 85,
  },
  {
    id: 'fc_2',
    subjectId: 'subj_sci',
    topic: 'Physics',
    front: 'State Newton\'s Second Law of Motion',
    back: 'Force equals mass times acceleration (F = m * a). Net force produces proportional acceleration in the direction of force.',
    category: 'Mechanics',
    difficulty: 'Easy',
    masteryLevel: 95,
  },
  {
    id: 'fc_3',
    subjectId: 'subj_cs',
    topic: 'Algorithms',
    front: 'What is the Big-O time complexity of Quick Sort (Average vs Worst)?',
    back: 'Average Case: O(N log N)\nWorst Case: O(N^2) (when bad pivot choices occur)',
    category: 'Sorting',
    difficulty: 'Hard',
    masteryLevel: 60,
  },
  {
    id: 'fc_4',
    subjectId: 'subj_eng',
    topic: 'Grammar',
    front: 'Define a "Semi-colon" and when to use it.',
    back: 'A punctuation mark (;) used to link two independent clauses that are closely related in thought, without a coordinating conjunction.',
    category: 'Punctuation',
    difficulty: 'Medium',
    masteryLevel: 90,
  },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: 'ass_1',
    subjectId: 'subj_math',
    title: 'Integration by Parts & Area Under Curves Problem Set',
    description: 'Complete problems 1 to 15 in Chapter 6. Show step-by-step working for partial credit.',
    dueDate: '2026-07-25',
    totalPoints: 100,
    status: 'graded',
    grade: 95,
    teacherFeedback: 'Excellent work Alex! Clean step proofs on problem 12.',
  },
  {
    id: 'ass_2',
    subjectId: 'subj_cs',
    title: 'Python Binary Search Tree Implementation',
    description: 'Write a complete Python script defining BST class with insert, search, and in-order traversal methods.',
    dueDate: '2026-07-28',
    totalPoints: 50,
    status: 'pending',
  },
];

export const MOCK_BADGES: BadgeItem[] = [
  {
    id: 'badge_streak_7',
    name: '7-Day Fire Streak',
    description: 'Studied consistently for 7 days in a row!',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: '2026-07-15',
    category: 'streak',
  },
  {
    id: 'badge_math_genius',
    name: 'Calculus Champion',
    description: 'Scored 100% on 3 Calculus quizzes.',
    icon: 'Award',
    unlocked: true,
    unlockedAt: '2026-07-18',
    category: 'quiz',
  },
  {
    id: 'badge_ai_explorer',
    name: 'AI Tutor Companion',
    description: 'Asked 20 questions to the AI Tutor.',
    icon: 'Sparkles',
    unlocked: true,
    unlockedAt: '2026-07-20',
    category: 'ai',
  },
  {
    id: 'badge_master_50',
    name: 'Century Scholar',
    description: 'Completed 50 video lessons and notes.',
    icon: 'Trophy',
    unlocked: false,
    category: 'mastery',
  },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    title: 'New AI Quiz Ready!',
    message: 'Your personalized AI Practice Quiz for Physics Mechanics is now available.',
    timestamp: '10 mins ago',
    read: false,
    type: 'quiz',
    linkTab: 'quizzes',
  },
  {
    id: 'notif_2',
    title: 'Study Streak Milestone!',
    message: '🔥 Congratulations! You hit a 12-day study streak. Keep it up!',
    timestamp: '2 hours ago',
    read: false,
    type: 'streak',
  },
  {
    id: 'notif_3',
    title: 'Teacher Announcement - Prof. Vance',
    message: 'Midterm exam prep notes for Computer Science have been uploaded to the PDF library.',
    timestamp: '1 day ago',
    read: true,
    type: 'announcement',
    linkTab: 'subjects',
  },
];

// Documentation Snippets for Developer View
export const FLUTTER_MAIN_CODE = `import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:provider/provider.dart';
import 'screens/splash_screen.dart';
import 'providers/auth_provider.dart';
import 'providers/learning_provider.dart';
import 'providers/theme_provider.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  runApp(const AiStudentLearningHubApp());
}

class AiStudentLearningHubApp extends StatelessWidget {
  const AiStudentLearningHubApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthProvider()),
        ChangeNotifierProvider(create: (_) => LearningProvider()),
        ChangeNotifierProvider(create: (_) => ThemeProvider()),
      ],
      child: Consumer<ThemeProvider>(
        builder: (context, themeProvider, child) {
          return MaterialApp(
            title: 'AI Student Learning Hub',
            debugShowCheckedModeBanner: false,
            themeMode: themeProvider.isDarkMode ? ThemeMode.dark : ThemeMode.light,
            theme: ThemeData(
              useMaterial3: true,
              colorSchemeSeed: const Color(0xFF1E40AF),
              brightness: Brightness.light,
              cardTheme: CardTheme(
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              ),
            ),
            darkTheme: ThemeData(
              useMaterial3: true,
              colorSchemeSeed: const Color(0xFF3B82F6),
              brightness: Brightness.dark,
            ),
            home: const SplashScreen(),
          );
        },
      ),
    );
  }
}`;

export const FIRESTORE_RULES_CODE = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User profile access
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Subjects & Lessons (Public read, Teacher/Admin write)
    match /subjects/{subjectId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['teacher', 'admin']);
    }
    
    match /lessons/{lessonId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['teacher', 'admin']);
    }

    // AI Chat History
    match /chat_history/{chatId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }

    // Quiz Submissions
    match /scores/{scoreId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
    }
  }
}`;
