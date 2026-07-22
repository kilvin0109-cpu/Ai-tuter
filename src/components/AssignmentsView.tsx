import React, { useState } from 'react';
import { FileCheck2, Clock, CheckCircle2, Upload, MessageSquare, AlertCircle } from 'lucide-react';
import { Assignment } from '../types';

interface AssignmentsViewProps {
  assignments: Assignment[];
  onSubmitAssignment: (assignmentId: string, solutionText: string) => void;
}

export const AssignmentsView: React.FC<AssignmentsViewProps> = ({
  assignments,
  onSubmitAssignment,
}) => {
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [solutionInput, setSolutionInput] = useState('');
  const [submittedToast, setSubmittedToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment || !solutionInput.trim()) return;
    onSubmitAssignment(selectedAssignment.id, solutionInput);
    setSelectedAssignment(null);
    setSolutionInput('');
    setSubmittedToast(true);
    setTimeout(() => setSubmittedToast(false), 3000);
  };

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {submittedToast && (
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center space-x-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Assignment submitted successfully to Teacher Portal!</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
          <FileCheck2 className="w-6 h-6 text-blue-600" />
          <span>Course Assignments Portal</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Track problem sets, submit written work, and read teacher feedback.
        </p>
      </div>

      {/* Assignments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {assignments.map((a) => (
          <div
            key={a.id}
            className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  a.status === 'graded'
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : a.status === 'submitted'
                    ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                    : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                }`}
              >
                {a.status}
              </span>
              <span className="text-xs text-slate-400 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Due: {a.dueDate}</span>
              </span>
            </div>

            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{a.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{a.description}</p>
            </div>

            {/* Teacher Feedback if Graded */}
            {a.status === 'graded' && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1 border border-slate-100 dark:border-slate-700">
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                  <span>Grade: {a.grade} / {a.totalPoints}</span>
                  <span className="text-emerald-600 font-extrabold">Passed</span>
                </div>
                {a.teacherFeedback && (
                  <p className="text-slate-500 dark:text-slate-400 italic">
                    "{a.teacherFeedback}"
                  </p>
                )}
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              {a.status === 'pending' ? (
                <button
                  onClick={() => setSelectedAssignment(a)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors flex items-center space-x-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Submit Solution</span>
                </button>
              ) : (
                <span className="text-xs text-slate-400 font-medium">Already Submitted</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Submission Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Submit: {selectedAssignment.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedAssignment(null)}
                className="text-slate-400"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Written Solution / Code / Answers
              </label>
              <textarea
                rows={5}
                required
                placeholder="Paste your solution or step-by-step working here..."
                value={solutionInput}
                onChange={(e) => setSolutionInput(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md"
            >
              Confirm & Submit Assignment
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
