'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTopics, getSubjects } from '@/lib/storage';
import { Topic, Subject } from '@/lib/types';

export default function FeynmanPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [subjects, setSubjects] = useState<Record<string, Subject>>({});
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [explanation, setExplanation] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [critique, setCritique] = useState<{
    vaguePoints: string[];
    undefinedTerms: string[];
    skippedConcepts: string[];
    overallFeedback: string;
  } | null>(null);
  const [rating, setRating] = useState<'hard' | 'medium' | 'easy' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTopics(getTopics().filter((t) => t.notes.trim()));
    setSubjects(
      getSubjects().reduce((acc, s) => {
        acc[s.id] = s;
        return acc;
      }, {} as Record<string, Subject>)
    );
  }, []);

  const handleSubmit = async () => {
    if (!selectedTopic || !explanation.trim()) return;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/feynman', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicNotes: selectedTopic.notes,
          explanation,
          topicName: selectedTopic.name,
        }),
      });

      const data = await response.json();
      console.log('API response:', data);

      if (data.error) {
        setError(data.error);
        setIsLoading(false);
        return;
      }

      setCritique(data.critique);
      setHasSubmitted(true);
    } catch {
      setError('Failed to analyze explanation. Please try again.');
    }
    setIsLoading(false);
  };

  const handleRate = async (r: 'hard' | 'medium' | 'easy') => {
    if (!selectedTopic || !critique) return;
    setRating(r);

    const { addFeynmanSession } = await import('@/lib/storage');
    addFeynmanSession(
      selectedTopic.id,
      selectedTopic.subjectId,
      selectedTopic.notes,
      explanation,
      critique,
      r
    );
  };

  const handleReset = () => {
    setSelectedTopic(null);
    setExplanation('');
    setHasSubmitted(false);
    setCritique(null);
    setRating(null);
  };

  const getSubjectColor = (subjectId: string) =>
    subjects[subjectId]?.color ?? '#2563eb';

  if (topics.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-center bg-white rounded-3xl p-12 border border-stone-200/80 shadow-lg shadow-stone-200/50 max-w-sm">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-violet-50 flex items-center justify-center text-3xl shadow-inner">🎓</div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">No Topics Yet</h2>
          <p className="text-stone-500 mb-6">
            Create topics with notes first, then come back to practice Feynman mode.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="px-6 py-2.5 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (!selectedTopic) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Feynman Mode</h1>
          <p className="text-stone-500">
            Pick a topic and explain it in your own words. No peeking at the notes.
          </p>
        </div>

        <div className="space-y-3">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className="w-full text-left bg-white rounded-2xl p-5 hover:bg-stone-50/80 transition-all duration-200 border border-stone-200/80 hover:border-stone-300/80 shadow-sm shadow-stone-100/50 hover:shadow-md flex items-center gap-4 transition-lift"
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white shadow-sm"
                style={{ backgroundColor: getSubjectColor(topic.subjectId) }}
              />
              <div>
                <p className="text-stone-900 font-semibold">{topic.name}</p>
                <p className="text-stone-500 text-sm">
                  {topic.notes.split(/\s+/).length} words ·{' '}
                  {subjects[topic.subjectId]?.name ?? 'Unknown'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (hasSubmitted && critique) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={handleReset}
          className="text-stone-500 hover:text-stone-700 mb-6 flex items-center gap-2 text-sm font-medium"
        >
          <span>←</span> Back to topics
        </button>

        <div className="mb-6">
          <p className="text-stone-500 text-sm mb-1">Explaining</p>
          <h2 className="text-2xl font-bold text-stone-900">{selectedTopic.name}</h2>
        </div>

        <div className="bg-white rounded-2xl p-6 mb-6 border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-stone-500 text-sm mb-2 font-medium">Your explanation</p>
          <p className="text-stone-800 leading-relaxed">{explanation}</p>
        </div>

        {critique.overallFeedback && (
          <div className="bg-blue-50 border border-blue-200/60 rounded-2xl p-6 mb-6">
            <p className="text-blue-800 font-semibold mb-2">Overall Feedback</p>
            <p className="text-stone-700 leading-relaxed">{critique.overallFeedback}</p>
          </div>
        )}

        {critique.vaguePoints.length > 0 && (
          <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-6 mb-4">
            <p className="text-amber-800 font-semibold mb-2">Vague Points</p>
            <ul className="space-y-2">
              {critique.vaguePoints.map((point, i) => (
                <li key={i} className="text-stone-700 text-sm flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {critique.undefinedTerms.length > 0 && (
          <div className="bg-orange-50 border border-orange-200/60 rounded-2xl p-6 mb-4">
            <p className="text-orange-800 font-semibold mb-2">Undefined Terms</p>
            <div className="flex flex-wrap gap-2">
              {critique.undefinedTerms.map((term, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                >
                  {term}
                </span>
              ))}
            </div>
          </div>
        )}

        {critique.skippedConcepts.length > 0 && (
          <div className="bg-red-50 border border-red-200/60 rounded-2xl p-6 mb-6">
            <p className="text-red-800 font-semibold mb-2">Skipped Concepts</p>
            <ul className="space-y-2">
              {critique.skippedConcepts.map((concept, i) => (
                <li key={i} className="text-stone-700 text-sm flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">•</span>
                  {concept}
                </li>
              ))}
            </ul>
          </div>
        )}

        {critique.vaguePoints.length === 0 &&
          critique.undefinedTerms.length === 0 &&
          critique.skippedConcepts.length === 0 && (
            <div className="bg-emerald-50 border border-emerald-200/60 rounded-2xl p-6 mb-6">
              <p className="text-emerald-800 font-semibold">Strong explanation!</p>
              <p className="text-stone-600 text-sm mt-1">
                No major gaps detected. Keep it up.
              </p>
            </div>
          )}

        {rating ? (
          <div className="bg-white rounded-2xl p-6 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
            <p className="text-stone-500 mb-2">Session saved</p>
            <p className="text-stone-900 font-semibold capitalize">Rating: {rating}</p>
            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2.5 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm"
            >
              Practice Another Topic
            </button>
          </div>
        ) : (
          <div>
            <p className="text-stone-500 text-center mb-4 font-medium">How hard was this topic to explain?</p>
            <div className="grid grid-cols-3 gap-3">
              {(['hard', 'medium', 'easy'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => handleRate(r)}
                  className={`py-3.5 rounded-xl font-semibold capitalize transition-all duration-200 ${
                    r === 'hard'
                      ? 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
                      : r === 'medium'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button
        onClick={() => setSelectedTopic(null)}
        className="text-stone-500 hover:text-stone-700 mb-6 flex items-center gap-2 text-sm font-medium"
      >
        <span>←</span> Back to topics
      </button>

      <div className="mb-6">
        <p className="text-stone-500 text-sm mb-1">Explain this topic:</p>
        <h2 className="text-2xl font-bold text-stone-900">{selectedTopic.name}</h2>
      </div>

      <div className="bg-white rounded-2xl p-6 mb-4 border border-stone-200/80 shadow-sm shadow-stone-100/50">
        <p className="text-stone-500 text-sm mb-4 font-medium">
          Write your explanation below. Pretend you&apos;re teaching it to someone who has never heard of it before.
          Don&apos;t look at any notes — explain from memory.
        </p>
        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          placeholder="Explain this topic in simple terms..."
          className="w-full bg-stone-50 text-stone-800 rounded-xl p-4 min-h-[200px] resize-none border-2 border-stone-100 focus:outline-none focus:border-[#2563eb] placeholder-stone-400"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200/60 rounded-xl p-4 mb-4">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!explanation.trim() || isLoading}
        className="w-full py-4 bg-[#2563eb] text-white rounded-xl font-semibold hover:bg-[#1d4ed8] transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
      >
        {isLoading ? 'Analyzing...' : 'Submit for Critique'}
      </button>
    </div>
  );
}
