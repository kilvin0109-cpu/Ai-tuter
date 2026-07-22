import React, { useState } from 'react';
import {
  Layers,
  Sparkles,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { Flashcard } from '../types';

interface FlashcardsViewProps {
  flashcards: Flashcard[];
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ flashcards: initialDeck }) => {
  const [deck, setDeck] = useState<Flashcard[]>(initialDeck);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  // AI Generator state
  const [subject, setSubject] = useState('Physics');
  const [topic, setTopic] = useState('Thermodynamics & Heat');
  const [generating, setGenerating] = useState(false);

  const card = deck[currentIndex] || deck[0];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleGenerateAiDeck = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/ai/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, topic, count: 6 }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate flashcards.');

      const newCards: Flashcard[] = data.flashcards.map((fc: any) => ({ ...fc, subjectId: 'custom' }));
      setDeck(newCards);
      setCurrentIndex(0);
      setIsFlipped(false);
      setShowAiModal(false);
    } catch (err: any) {
      alert(`Error generating deck: ${err.message}`);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
            <Layers className="w-6 h-6 text-amber-500" />
            <span>3D Spaced Repetition Flashcards</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click card to flip between Question and Answer.
          </p>
        </div>

        <button
          onClick={() => setShowAiModal(true)}
          className="bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-2 shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate AI Flashcard Deck</span>
        </button>
      </div>

      {/* AI Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Generate AI Flashcards</span>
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
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Topic / Sub-chapter
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <button
              onClick={handleGenerateAiDeck}
              disabled={generating}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{generating ? 'Generating 6 AI Flashcards...' : 'Generate Flashcards'}</span>
            </button>
          </div>
        </div>
      )}

      {/* 3D Flip Flashcard Display Container */}
      {card && (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 px-2">
            <span>
              Card {currentIndex + 1} of {deck.length}
            </span>
            <span className="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2.5 py-0.5 rounded-full font-bold">
              {card.category || 'General'}
            </span>
          </div>

          {/* Interactive Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="perspective-[1000px] w-full min-h-[300px] cursor-pointer group"
          >
            <div
              className={`relative w-full h-full min-h-[300px] duration-500 transition-all transform-style-3d bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8 shadow-xl flex flex-col justify-between ${
                isFlipped ? 'rotate-y-180 bg-slate-900 text-white dark:bg-slate-800' : ''
              }`}
            >
              {!isFlipped ? (
                /* Front Side */
                <div className="flex flex-col justify-between h-full space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Question</span>
                    <RotateCw className="w-4 h-4 text-slate-400 group-hover:rotate-45 transition-transform" />
                  </div>
                  <div className="text-center py-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-relaxed">
                      {card.front}
                    </h3>
                  </div>
                  <p className="text-[11px] text-center text-slate-400 italic">
                    Tap to reveal answer 👆
                  </p>
                </div>
              ) : (
                /* Back Side */
                <div className="flex flex-col justify-between h-full space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-amber-400">Answer Explanation</span>
                    <RotateCw className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-center py-6">
                    <p className="text-base sm:text-lg text-slate-800 dark:text-slate-100 leading-relaxed font-medium whitespace-pre-line">
                      {card.back}
                    </p>
                  </div>
                  <p className="text-[11px] text-center text-amber-400/80 italic">
                    Tap to flip back
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 rounded-2xl text-slate-700 dark:text-slate-200 shadow-sm transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleNext}
                className="px-4 py-2.5 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold text-xs rounded-xl hover:bg-rose-200 transition-colors"
              >
                Need Review
              </button>
              <button
                onClick={handleNext}
                className="px-4 py-2.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-xl hover:bg-emerald-200 transition-colors"
              >
                Mastered
              </button>
            </div>

            <button
              onClick={handleNext}
              className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 rounded-2xl text-slate-700 dark:text-slate-200 shadow-sm transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
