import { useState } from 'react';
import { GraduationCap, CheckCircle2, RotateCcw, ChevronRight, BookOpen, Award } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { LESSONS } from '@/data/lessons';
import type { LearningLesson, LiteracyLevel } from '@/types';

const CATEGORIES = ['All', 'Savings', 'Budgeting', 'Banking', 'Insurance', 'Fraud Prevention'];

export function LearningHub() {
  const { profile, learningProgress, markLessonComplete, setCurrentPage } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLesson, setActiveLesson] = useState<LearningLesson | null>(null);
  const [explanationLevel, setExplanationLevel] = useState<LiteracyLevel>('beginner');

  if (!profile) return null;

  const lessons = selectedCategory === 'All'
    ? LESSONS
    : LESSONS.filter((l) => l.category === selectedCategory);

  const isCompleted = (topic: string) => learningProgress.some((p) => p.topic === topic && p.completed);

  if (activeLesson) {
    const explanation =
      explanationLevel === 'beginner'
        ? activeLesson.beginnerExplanation
        : explanationLevel === 'intermediate'
        ? activeLesson.intermediateExplanation
        : activeLesson.advancedExplanation;

    return (
      <div className="space-y-4 p-4 md:p-6">
        <button
          onClick={() => setActiveLesson(null)}
          className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-700"
        >
          <ChevronRight className="h-4 w-4 rotate-180" />
          Back to lessons
        </button>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-amber-100 p-2">
              <BookOpen className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-400">{activeLesson.category}</p>
              <h1 className="text-xl font-bold text-gray-900">{activeLesson.title}</h1>
            </div>
          </div>

          <div className="mt-5 flex gap-1.5">
            {(['beginner', 'intermediate', 'advanced'] as LiteracyLevel[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setExplanationLevel(lvl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  explanationLevel === lvl
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-gray-50 p-4">
            <p className="text-sm leading-relaxed text-gray-800">{explanation}</p>
          </div>

          <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs font-semibold text-blue-700">Example</p>
            <p className="mt-1 text-sm text-blue-800">{activeLesson.example}</p>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-gray-700">{activeLesson.question}</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  markLessonComplete(activeLesson.topic, explanationLevel, 100);
                  setActiveLesson(null);
                }}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                Yes, I understood
              </button>
              <button
                onClick={() => {
                  const levels: LiteracyLevel[] = ['beginner', 'intermediate', 'advanced'];
                  const currentIdx = levels.indexOf(explanationLevel);
                  const simpler = levels[Math.max(0, currentIdx - 1)];
                  setExplanationLevel(simpler);
                }}
                className="flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                <RotateCcw className="h-4 w-4" />
                Explain again (simpler)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Learning Hub</h1>
        <p className="mt-1 text-sm text-gray-500">Quick 60-second lessons. Same knowledge, personalized explanation.</p>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <Award className="h-5 w-5 text-amber-600" />
        <p className="text-sm text-amber-700">
          {learningProgress.filter((p) => p.completed).length} of {LESSONS.length} lessons completed
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {lessons.map((lesson) => {
          const completed = isCompleted(lesson.topic);
          return (
            <button
              key={lesson.id}
              onClick={() => {
                setActiveLesson(lesson);
                setExplanationLevel(profile.literacy_level);
              }}
              className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition-all hover:shadow-md"
            >
              <div className={`flex-shrink-0 rounded-xl p-2 ${completed ? 'bg-emerald-100' : 'bg-gray-100'}`}>
                {completed ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <GraduationCap className="h-5 w-5 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-400">{lesson.category}</p>
                <p className="text-sm font-semibold text-gray-900">{lesson.title}</p>
                <p className="mt-0.5 text-xs text-gray-500">~60 seconds</p>
              </div>
              <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-300" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
