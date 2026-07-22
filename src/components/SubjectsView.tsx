import React, { useState } from 'react';
import {
  BookOpen,
  Play,
  FileText,
  CheckCircle,
  Bookmark,
  BookmarkCheck,
  Download,
  Search,
  Maximize2,
  Clock,
  Sparkles,
  ChevronLeft,
  Volume2,
} from 'lucide-react';
import { Subject, Lesson } from '../types';

interface SubjectsViewProps {
  subjects: Subject[];
  lessons: Lesson[];
  selectedSubjectId?: string;
  onBookmarkLesson: (lessonId: string) => void;
  onCompleteLesson: (lessonId: string) => void;
}

export const SubjectsView: React.FC<SubjectsViewProps> = ({
  subjects,
  lessons,
  selectedSubjectId: initialSubjectId,
  onBookmarkLesson,
  onCompleteLesson,
}) => {
  const [activeSubjectId, setActiveSubjectId] = useState<string>(
    initialSubjectId || subjects[0]?.id || 'subj_math'
  );
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(lessons[0] || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMediaTab, setActiveMediaTab] = useState<'video' | 'pdf'>('video');
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const activeSubject = subjects.find((s) => s.id === activeSubjectId) || subjects[0];
  const subjectLessons = lessons.filter(
    (l) =>
      l.subjectId === activeSubjectId &&
      (l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const handleDownloadPdf = (lesson: Lesson) => {
    setDownloadSuccess(`Downloaded "${lesson.title} - PDF Notes" to local offline storage!`);
    setTimeout(() => setDownloadSuccess(null), 3500);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Download Alert Toast */}
      {downloadSuccess && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 text-xs font-bold animate-bounce">
          <Download className="w-4 h-4" />
          <span>{downloadSuccess}</span>
        </div>
      )}

      {/* Header & Subject Selector Pills */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center space-x-2">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <span>Subjects & Interactive Lessons</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Browse video lectures, read PDF summaries, and bookmark key chapters.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search topics or lessons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Subject Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {subjects.map((subj) => (
            <button
              key={subj.id}
              onClick={() => {
                setActiveSubjectId(subj.id);
                const first = lessons.find((l) => l.subjectId === subj.id);
                if (first) setActiveLesson(first);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                activeSubjectId === subj.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{subj.title}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/10 text-current">
                {lessons.filter((l) => l.subjectId === subj.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Main Lesson Viewer */}
      {activeLesson ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Player Area (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
              {/* Media Toggle Header */}
              <div className="p-3 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveMediaTab('video')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 ${
                      activeMediaTab === 'video'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Video Lecture</span>
                  </button>
                  <button
                    onClick={() => setActiveMediaTab('pdf')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 ${
                      activeMediaTab === 'pdf'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>PDF Notes</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onBookmarkLesson(activeLesson.id)}
                    className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    title="Bookmark Lesson"
                  >
                    {activeLesson.bookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-blue-600 fill-blue-600" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => handleDownloadPdf(activeLesson)}
                    className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    title="Download PDF Notes"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Player Body */}
              {activeMediaTab === 'video' ? (
                <div className="relative bg-black aspect-video flex items-center justify-center">
                  <video
                    src={activeLesson.videoUrl}
                    controls
                    className="w-full h-full object-contain"
                    poster={activeSubject?.bannerImage}
                  >
                    Your browser does not support HTML video playback.
                  </video>
                </div>
              ) : (
                <div className="p-6 bg-slate-50 dark:bg-slate-950 min-h-[350px] flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-900 dark:text-white">
                      {activeLesson.title} - Official Study PDF
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md">
                      Interactive high-yield summary, key formulas, and chapter study guide.
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <a
                      href={activeLesson.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition-colors"
                    >
                      Open PDF in New Tab
                    </a>
                    <button
                      onClick={() => handleDownloadPdf(activeLesson)}
                      className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-300 transition-colors"
                    >
                      Save Offline
                    </button>
                  </div>
                </div>
              )}

              {/* Lesson Details Footer */}
              <div className="p-5 space-y-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-blue-600 dark:text-blue-400">
                      {activeSubject?.title}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {activeLesson.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => onCompleteLesson(activeLesson.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                      activeLesson.completed
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{activeLesson.completed ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeLesson.description}
                </p>

                {/* Topics tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeLesson.topics.map((tp) => (
                    <span
                      key={tp}
                      className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full font-medium"
                    >
                      #{tp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Lessons Sidebar Playlist (1 Col) */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
              <span>Chapter Playlist ({subjectLessons.length})</span>
              <span className="text-xs font-normal text-slate-400">
                {subjectLessons.filter((l) => l.completed).length} / {subjectLessons.length} Done
              </span>
            </h3>

            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {subjectLessons.map((l, index) => {
                const isSelected = activeLesson.id === l.id;
                return (
                  <div
                    key={l.id}
                    onClick={() => setActiveLesson(l)}
                    className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-400 dark:border-blue-700 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          l.completed
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {l.completed ? <CheckCircle className="w-4 h-4" /> : index + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 dark:text-white line-clamp-1">
                          {l.title}
                        </h4>
                        <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-1">
                          <span className="flex items-center space-x-0.5">
                            <Clock className="w-3 h-3" />
                            <span>{l.durationMinutes} mins</span>
                          </span>
                          <span>•</span>
                          <span>{l.topics[0]}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
            No lessons match your search criteria.
          </p>
        </div>
      )}
    </div>
  );
};
