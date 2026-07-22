import React, { useState } from 'react';
import {
  Code2,
  Database,
  Shield,
  BookOpen,
  Copy,
  Check,
  FolderTree,
  Terminal,
  Layers,
  Sparkles,
} from 'lucide-react';
import { FLUTTER_MAIN_CODE, FIRESTORE_RULES_CODE } from '../data/mockData';

const FOLDER_TREE_TEXT = `ai_student_learning_hub/
├── android/
├── ios/
├── lib/
│   ├── main.dart                      # Entry point with Firebase & Provider setup
│   ├── firebase_options.dart          # Auto-generated Firebase config
│   ├── constants/
│   │   ├── app_colors.dart            # Material Design 3 blue theme
│   │   └── api_constants.dart         # Gemini LLM API endpoints
│   ├── models/
│   │   ├── user_model.dart            # Student, Teacher, Admin schema
│   │   ├── subject_model.dart         # Course & Subject definitions
│   │   ├── lesson_model.dart          # Video & PDF lesson models
│   │   ├── quiz_model.dart            # Questions & option indexes
│   │   ├── chat_message_model.dart    # AI chat payload model
│   │   └── assignment_model.dart      # Submission & grading schema
│   ├── providers/
│   │   ├── auth_provider.dart         # Firebase Auth (Email, Google, Phone)
│   │   ├── learning_provider.dart     # Firestore state & local cache
│   │   ├── ai_tutor_provider.dart     # Gemini 3.6 Flash streaming chat
│   │   └── theme_provider.dart        # Light / Dark mode state
│   ├── services/
│   │   ├── firebase_service.dart      # Firestore & Storage operations
│   │   ├── gemini_ai_service.dart     # LLM API requests & response parser
│   │   └── notification_service.dart  # Firebase Cloud Messaging (FCM)
│   ├── views/
│   │   ├── splash_screen.dart         # Animated entry splash
│   │   ├── auth/
│   │   │   ├── login_screen.dart      # Email/Google/Phone Login
│   │   │   ├── register_screen.dart   # Student/Teacher signup
│   │   │   └── forgot_password.dart   # Reset email trigger
│   │   ├── student/
│   │   │   ├── home_dashboard.dart    # Student main dashboard
│   │   │   ├── subject_list_view.dart # Catalog grid
│   │   │   ├── lesson_player_screen.dart # Video & PDF viewer
│   │   │   ├── quiz_screen.dart       # Timed test runner
│   │   │   ├── ai_chat_screen.dart    # AI Tutor chat view
│   │   │   ├── homework_solver_screen.dart # Math solver
│   │   │   └── flashcards_screen.dart # 3D flip card viewer
│   │   ├── teacher/
│   │   │   └── teacher_dashboard.dart # Content upload portal
│   │   └── admin/
│   │       └── admin_dashboard.dart   # User control panel
│   └── widgets/
│       ├── custom_button.dart
│       ├── progress_card.dart
│       └── ai_typing_indicator.dart
├── firestore.rules                    # Security rules
├── pubspec.yaml                       # Flutter dependencies
└── README.md                          # Full documentation`;

const FIRESTORE_SCHEMA_JSON = `{
  "collections": {
    "users": {
      "doc_id": "userId (Firebase Auth UID)",
      "fields": {
        "name": "string",
        "email": "string",
        "role": "student | teacher | admin",
        "grade": "string",
        "studyStreak": "number",
        "points": "number",
        "createdAt": "timestamp"
      }
    },
    "subjects": {
      "doc_id": "subj_math",
      "fields": {
        "title": "string",
        "code": "string",
        "totalLessons": "number",
        "category": "STEM | Humanities"
      }
    },
    "lessons": {
      "doc_id": "lesson_101",
      "fields": {
        "subjectId": "string",
        "title": "string",
        "videoUrl": "string (Firebase Storage / CDN)",
        "pdfUrl": "string (Firebase Storage / CDN)",
        "durationMinutes": "number"
      }
    },
    "chat_history": {
      "doc_id": "chat_session_id",
      "fields": {
        "userId": "string",
        "messages": [
          { "sender": "user | ai", "content": "string", "timestamp": "timestamp" }
        ]
      }
    }
  }
}`;

export const DeveloperDocsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'main_code' | 'rules' | 'schema' | 'guide'>('architecture');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopyCode = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 rounded-3xl p-6 text-white shadow-xl space-y-2">
        <div className="inline-flex items-center space-x-2 bg-blue-500/20 px-3 py-1 rounded-full text-xs font-semibold text-blue-300">
          <Code2 className="w-3.5 h-3.5" />
          <span>Flutter & Firebase Cross-Platform Architecture</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">Developer Source Code & Blueprint</h2>
        <p className="text-xs text-slate-300 max-w-2xl">
          Production Flutter codebase structure, Firebase Security Rules, Firestore database schema, and deployment documentation.
        </p>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'architecture', label: '1. Folder Structure', icon: FolderTree },
          { id: 'main_code', label: '2. Flutter main.dart', icon: Code2 },
          { id: 'rules', label: '3. Security Rules', icon: Shield },
          { id: 'schema', label: '4. Firestore Schema', icon: Database },
          { id: 'guide', label: '5. Setup & Deploy', icon: Terminal },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="bg-slate-900 rounded-2xl p-5 text-slate-100 font-mono text-xs overflow-x-auto shadow-xl relative border border-slate-800">
        {/* Copy Button */}
        <button
          onClick={() => {
            const textToCopy =
              activeTab === 'architecture'
                ? FOLDER_TREE_TEXT
                : activeTab === 'main_code'
                ? FLUTTER_MAIN_CODE
                : activeTab === 'rules'
                ? FIRESTORE_RULES_CODE
                : activeTab === 'schema'
                ? FIRESTORE_SCHEMA_JSON
                : 'See Setup Instructions below';
            handleCopyCode(textToCopy, activeTab);
          }}
          className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-sans font-semibold flex items-center space-x-1.5 border border-slate-700"
        >
          {copiedSection === activeTab ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copiedSection === activeTab ? 'Copied' : 'Copy Code'}</span>
        </button>

        {activeTab === 'architecture' && <pre>{FOLDER_TREE_TEXT}</pre>}

        {activeTab === 'main_code' && <pre>{FLUTTER_MAIN_CODE}</pre>}

        {activeTab === 'rules' && <pre>{FIRESTORE_RULES_CODE}</pre>}

        {activeTab === 'schema' && <pre>{FIRESTORE_SCHEMA_JSON}</pre>}

        {activeTab === 'guide' && (
          <div className="font-sans space-y-4 text-slate-200 text-xs leading-relaxed">
            <h3 className="text-base font-bold text-white font-mono">🚀 Flutter & Firebase Deployment Guide</h3>

            <div className="space-y-2">
              <p className="font-bold text-blue-400">Step 1: Install Dependencies</p>
              <div className="bg-black/50 p-3 rounded-xl font-mono text-[11px]">
                flutter pub add firebase_core firebase_auth cloud_firestore firebase_storage provider google_generative_ai
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-bold text-blue-400">Step 2: Configure Firebase CLI</p>
              <div className="bg-black/50 p-3 rounded-xl font-mono text-[11px]">
                npm install -g firebase-tools<br />
                flutterfire configure
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-bold text-blue-400">Step 3: Run Mobile Application</p>
              <div className="bg-black/50 p-3 rounded-xl font-mono text-[11px]">
                flutter run -d chrome # For Web preview<br />
                flutter run -d iphone # For iOS simulator<br />
                flutter run -d android # For Android device
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
