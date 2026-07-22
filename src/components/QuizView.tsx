import React, { useState, useEffect } from 'react';
import {
  FileQuestion,
  Sparkles,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
  RefreshCw,
  Plus,
  Play,
  ArrowRight,
} from 'lucide-react';
import { Quiz, QuizQuestion } from '../types';

interface QuizViewProps {
  quizzes: Quiz[];
  onQuizComplete: (quizId: string, scorePercentage: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ quizzes: initialQuizzes, onQuizComplete }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>(initialQuizzes);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 mins in seconds
  const [showAiModal, setShowAiModal] = useState(false);

  // AI Generator Form State
  const [aiSubject, setAiSubject] = useState('Mathematics');
  const [aiTopic, setAiTopic] = useState('Algebra & Equations');
  const [aiDifficulty, setAiDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [generating, setGenerating] = useState(false);

  // Timer effect during active quiz
  useEffect(() => {
    if (!activeQuiz || quizFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setQuizFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeQuiz, quizFinished]);

  const handleStartQuiz = (q: Quiz) => {
    setActiveQuiz(q);
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setQuizFinished(false);
    setTimeLeft(q.durationMinutes * 60);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (quizFinished) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIdx]: optionIndex,
    }));
  };

  const calculateScore = () => {
    if (!activeQuiz) return 0;
    let correct = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        correct++;
      }
    });
    return Math.round((correct / activeQuiz.questions.length) * 100);
  };

  const handleFinishQuiz = () => {
    setQuizFinished(true);
    const scorePct = calculateScore();
    if (activeQuiz) {
      onQuizComplete(activeQuiz.id, scorePct);
    }
  };

  const handleGenerateAiQuiz = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: aiSubject,
          topic: aiTopic,
          difficulty: aiDifficulty,
          count: 4,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate AI quiz.');

      const newQuiz: Quiz = {
        id: `quiz_ai_${Date.now()}`,
        subjectId: 'subj_custom',
        title: `AI ${aiSubject} Sprint: ${aiTopic}`,
        description: `Custom AI-generated quiz at ${aiDifficulty} difficulty.`,
        durationMinutes: 5,
        totalQuestions: data.questions.length,
        difficulty: aiDifficulty,
        questions: data.questions,
      };

      setQuizzes((prev) => [newQuiz, ...prev]);
      setShowAiModal(false);
      handleStartQuiz(newQuiz);
    } catch (err: any) {
      alert(`Error generating quiz: ${err.message}`);
    } finally {
      setGenerating(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
            <FileQuestion className="w-6 h-6 text-blue-600" />
            <span>Practice Quizzes & Mock Tests</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Assess your subject mastery or generate instant AI practice sets.
          </p>
        </div>

        {!activeQuiz && (
          <button
            onClick={() => setShowAiModal(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center space-x-2 shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Generate Custom AI Quiz</span>
          </button>
        )}
      </div>

      {/* AI Quiz Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span>AI Practice Quiz Generator</span>
              </h3>
              <button onClick={() => setShowAiModal(false)} className="text-slate-400">
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={aiSubject}
                  onChange={(e) => setAiSubject(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Topic / Focus Chapter
                </label>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Difficulty Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Easy', 'Medium', 'Hard'] as const).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setAiDifficulty(diff)}
                      className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                        aiDifficulty === diff
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerateAiQuiz}
              disabled={generating}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{generating ? 'Generating Questions with AI...' : 'Create Quiz Now'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Quiz List View */}
      {!activeQuiz && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizzes.map((q) => (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 hover:border-blue-400 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">
                  {q.difficulty} Difficulty
                </span>
                <span className="text-xs text-slate-400 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{q.durationMinutes} Mins</span>
                </span>
              </div>

              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{q.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{q.description}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {q.totalQuestions} Multiple Choice Qs
                </span>
                <button
                  onClick={() => handleStartQuiz(q)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Start Test</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Active Quiz Runner View */}
      {activeQuiz && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
          {/* Quiz Top Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{activeQuiz.title}</h3>
              <p className="text-xs text-slate-400">
                Question {currentQuestionIdx + 1} of {activeQuiz.questions.length}
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1.5 bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900 font-mono text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(timeLeft)}</span>
              </div>
              <button
                onClick={() => setActiveQuiz(null)}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                Exit Quiz
              </button>
            </div>
          </div>

          {!quizFinished ? (
            /* Question Box */
            <div className="space-y-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {activeQuiz.questions[currentQuestionIdx]?.question}
                </h4>
              </div>

              {/* Options list */}
              <div className="space-y-3">
                {activeQuiz.questions[currentQuestionIdx]?.options.map((option, oIdx) => {
                  const isSelected = selectedAnswers[currentQuestionIdx] === oIdx;
                  return (
                    <div
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`p-4 rounded-2xl border text-xs sm:text-sm font-semibold cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                    >
                      <span>
                        <span className="font-bold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                        {option}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                  );
                })}
              </div>

              {/* Step Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestionIdx === 0}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-50"
                >
                  Previous
                </button>

                {currentQuestionIdx < activeQuiz.questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQuestionIdx((prev) => prev + 1)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center space-x-1"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinishQuiz}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md"
                  >
                    Submit Test & Grade
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results & Step Explanations Summary */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto shadow-inner">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  Quiz Complete! Score: {calculateScore()}%
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  You scored {calculateScore() >= 70 ? 'Pass 🎉' : 'Needs Review 📚'} on this practice sprint.
                </p>
              </div>

              {/* Explanations List */}
              <div className="text-left space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">
                  Detailed Step Explanations
                </h4>
                {activeQuiz.questions.map((q, idx) => {
                  const userAns = selectedAnswers[idx];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-2xl border text-xs space-y-2 ${
                        isCorrect
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                          : 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900'
                      }`}
                    >
                      <div className="flex items-center space-x-2 font-bold text-slate-900 dark:text-white">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                        <span>
                          Q{idx + 1}: {q.question}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 pl-6">
                        <span className="font-bold">Correct Answer:</span> {q.options[q.correctIndex]}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 pl-6 italic">
                        💡 {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setActiveQuiz(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md"
              >
                Back to All Quizzes
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
