import React, { useState } from 'react';
import {
  Users,
  Video,
  FileText,
  Plus,
  Send,
  BookOpen,
  CheckCircle,
  BarChart2,
  Megaphone,
} from 'lucide-react';
import { Lesson, Quiz, Assignment } from '../types';

interface TeacherDashboardViewProps {
  onAddLesson: (lesson: Lesson) => void;
  onAddQuiz: (quiz: Quiz) => void;
  onSendAnnouncement: (title: string, message: string) => void;
}

export const TeacherDashboardView: React.FC<TeacherDashboardViewProps> = ({
  onAddLesson,
  onAddQuiz,
  onSendAnnouncement,
}) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);

  // Lesson Upload Form State
  const [lessonTitle, setLessonTitle] = useState('');
  const [subjectId, setSubjectId] = useState('subj_math');
  const [lessonDesc, setLessonDesc] = useState('');
  const [videoUrl, setVideoUrl] = useState('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');

  // Announcement State
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonTitle.trim()) return;

    const newLesson: Lesson = {
      id: `les_teach_${Date.now()}`,
      subjectId,
      title: lessonTitle,
      description: lessonDesc || 'Uploaded by Teacher',
      durationMinutes: 20,
      videoUrl,
      pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      topics: ['Teacher Module', 'Midterm Prep'],
      completed: false,
      bookmarked: false,
      order: 99,
    };

    onAddLesson(newLesson);
    setShowUploadModal(false);
    setLessonTitle('');
    setLessonDesc('');
    alert('Lesson video and PDF published successfully!');
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim()) return;
    onSendAnnouncement(annTitle, annMessage);
    setShowAnnouncementModal(false);
    setAnnTitle('');
    setAnnMessage('');
    alert('Announcement broadcasted to all students!');
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-800 to-purple-800 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5 text-indigo-300" />
            <span>Teacher Portal • Prof. Vance</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Classroom Management Hub</h2>
          <p className="text-xs text-indigo-100/90 max-w-xl">
            Upload video lectures, attach PDF notes, publish custom quizzes, and monitor student progress metrics.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowUploadModal(true)}
            className="bg-white text-indigo-800 font-bold text-xs px-4 py-2.5 rounded-xl shadow hover:bg-indigo-50 transition-colors flex items-center space-x-1.5"
          >
            <Video className="w-4 h-4 text-indigo-600" />
            <span>Upload Lesson Video / PDF</span>
          </button>
          <button
            onClick={() => setShowAnnouncementModal(true)}
            className="bg-indigo-700 hover:bg-indigo-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-white/20 transition-colors flex items-center space-x-1.5"
          >
            <Megaphone className="w-4 h-4" />
            <span>Broadcast Announcement</span>
          </button>
        </div>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400">Total Enrolled Students</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">142</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400">Average Quiz Accuracy</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">86.4%</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400">Published Video Lessons</p>
          <p className="text-2xl font-extrabold text-blue-600 mt-1">38</p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400">Assignments Graded</p>
          <p className="text-2xl font-extrabold text-indigo-600 mt-1">128 / 130</p>
        </div>
      </div>

      {/* Upload Video/PDF Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateLesson}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <Video className="w-5 h-5 text-indigo-600" />
                <span>Upload Lesson Video & Notes</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Subject Category
                </label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                >
                  <option value="subj_math">Mathematics</option>
                  <option value="subj_sci">Science</option>
                  <option value="subj_cs">Computer Science</option>
                  <option value="subj_eng">English</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Lesson Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Organic Reactions & Reaction Mechanisms"
                  value={lessonTitle}
                  onChange={(e) => setLessonTitle(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Description / Chapter Overview
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief summary of what students will learn..."
                  value={lessonDesc}
                  onChange={(e) => setLessonDesc(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md"
            >
              Publish Lesson to Students
            </button>
          </form>
        </div>
      )}

      {/* Broadcast Modal */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleBroadcast}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <Megaphone className="w-5 h-5 text-indigo-600" />
                <span>Send Class Announcement</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAnnouncementModal(false)}
                className="text-slate-400"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Announcement Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Midterm Exam Schedule Updated"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Message Content
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write message to broadcast to student mobile devices..."
                  value={annMessage}
                  onChange={(e) => setAnnMessage(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md"
            >
              Send Push Announcement
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
