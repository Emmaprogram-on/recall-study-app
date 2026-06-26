'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getDueCards, updateCardSchedule, addCardReview, logSession, getUserStats } from '@/lib/storage';
import { buildRoundRobinQueue } from '@/lib/queue-builder';
import { ratingToQuality, calculateSM2 } from '@/lib/spaced-repetition';
import { Card, UserRating } from '@/lib/types';

export default function StudyPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [hasAnswered, setHasAnswered] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, correct: 0, startTime: 0 });
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const due = getDueCards();
    const queue = buildRoundRobinQueue(due);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCards(queue);
    setSessionStats((prev) => ({ ...prev, startTime: Date.now() }));
  }, []);

  if (cards.length === 0 && !sessionDone) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-center bg-white rounded-3xl p-12 border border-stone-200/80 shadow-lg shadow-stone-200/50 max-w-sm">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-50 flex items-center justify-center text-3xl shadow-inner">🌟</div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">All caught up!</h2>
          <p className="text-stone-500">No cards due for review right now.</p>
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

  if (sessionDone) {
    // eslint-disable-next-line react-hooks/purity
    const timeSpent = Date.now() - sessionStats.startTime;
    const accuracy = sessionStats.reviewed > 0
      ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100)
      : 0;

    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-8 px-4">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#2563eb] to-emerald-500 flex items-center justify-center text-4xl shadow-lg shadow-blue-900/20">🎉</div>
          <h2 className="text-3xl font-bold text-stone-900 mb-2">Session Complete!</h2>
          <p className="text-stone-500">Great work. Keep the streak going.</p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-stone-900">{sessionStats.reviewed}</p>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">Cards Reviewed</p>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-emerald-600">{accuracy}%</p>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">Accuracy</p>
          </div>
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-stone-200/80 shadow-sm shadow-stone-200/50 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-[#2563eb]">{Math.round(timeSpent / 60000)}m</p>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">Time Spent</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-2.5 bg-stone-100 text-stone-700 rounded-xl font-medium hover:bg-stone-200 transition"
          >
            Dashboard
          </Link>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm"
          >
            Study More
          </button>
        </div>
      </div>
    );
  }

  if (!sessionStarted) {
    const estimatedMinutes = Math.max(1, Math.ceil(cards.length * 0.5));
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-8 px-4">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-[#2563eb] to-blue-400 flex items-center justify-center text-5xl shadow-xl shadow-blue-900/15">📚</div>
          <h2 className="text-3xl font-bold text-stone-900 mb-3">Ready to Review?</h2>
          <p className="text-stone-500">You have {cards.length} cards waiting.</p>
        </div>

        <div className="bg-white rounded-2xl p-8 text-center w-72 border border-stone-200/80 shadow-lg shadow-stone-200/50">
          <p className="text-5xl font-bold text-[#2563eb] mb-2">{cards.length}</p>
          <p className="text-stone-500">Cards Due</p>
          <div className="mt-5 pt-5 border-t border-stone-100">
            <p className="text-xl text-stone-700">~{estimatedMinutes} min</p>
            <p className="text-stone-400 text-sm">Estimated Time</p>
          </div>
        </div>

        <button
          onClick={() => setSessionStarted(true)}
          className="px-8 py-4 bg-[#2563eb] text-white text-lg font-semibold rounded-2xl hover:bg-[#1d4ed8] transition shadow-lg shadow-blue-900/20"
        >
          Start Review
        </button>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasAnswered(true);
    setShowAnswer(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && userAnswer.trim()) {
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  const handleRate = (rating: UserRating) => {
    const quality = ratingToQuality(rating);
    const result = calculateSM2(
      quality,
      currentCard.easeFactor,
      currentCard.interval,
      currentCard.repetitions
    );

    updateCardSchedule(
      currentCard.id,
      result.easeFactor,
      result.interval,
      result.repetitions,
      result.nextReview
    );
    addCardReview(currentCard.id, rating, quality);

    setSessionStats((prev) => ({
      ...prev,
      reviewed: prev.reviewed + 1,
      correct: rating !== 'hard' ? prev.correct + 1 : prev.correct,
    }));

    if (currentIndex + 1 >= cards.length) {
      logSession(
        sessionStats.reviewed + 1,
        0,
        Date.now() - sessionStats.startTime,
        Math.round(((sessionStats.correct + (rating !== 'hard' ? 1 : 0)) / (sessionStats.reviewed + 1)) * 100)
      );
      setSessionDone(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setUserAnswer('');
      setHasAnswered(false);
      setShowAnswer(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'fill-blank': return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'explain': return 'bg-violet-50 text-violet-700 border-violet-200';
      case 'true-false': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="flex justify-between items-center mb-6">
          <span className="text-stone-500 text-sm font-medium">
            {currentIndex + 1} / {cards.length}
          </span>
          <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${getTypeColor(currentCard.type)}`}>
            {currentCard.type.replace('-', ' ')}
          </span>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6 border border-stone-200/80 shadow-lg shadow-stone-200/50">
          <p className="text-lg sm:text-xl text-stone-800 leading-relaxed font-medium">{currentCard.front}</p>
        </div>

        {currentCard.type === 'true-false' ? (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => { setUserAnswer('True'); handleRate('medium'); }}
              disabled={hasAnswered}
              className="py-4 bg-white border-2 border-stone-200 text-stone-700 rounded-xl font-medium hover:border-[#2563eb] hover:text-[#2563eb] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              True
            </button>
            <button
              onClick={() => { setUserAnswer('False'); handleRate('medium'); }}
              disabled={hasAnswered}
              className="py-4 bg-white border-2 border-stone-200 text-stone-700 rounded-xl font-medium hover:border-[#2563eb] hover:text-[#2563eb] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              False
            </button>
          </div>
        ) : currentCard.type === 'explain' || currentCard.type === 'short-answer' ? (
          <div>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={hasAnswered}
              placeholder="Type your answer..."
              className="w-full bg-white text-stone-800 rounded-xl p-4 mb-4 resize-none min-h-[120px] border-2 border-stone-200 focus:outline-none focus:border-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed placeholder-stone-400"
            />
            {!hasAnswered && (
              <button
                onClick={handleSubmit}
                disabled={!userAnswer.trim()}
                className="w-full py-3.5 bg-[#2563eb] text-white rounded-xl font-semibold hover:bg-[#1d4ed8] transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                Submit Answer
              </button>
            )}
          </div>
        ) : (
          <div>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={hasAnswered}
              placeholder="Type your answer..."
              className="w-full bg-white text-stone-800 rounded-xl p-4 mb-4 border-2 border-stone-200 focus:outline-none focus:border-[#2563eb] disabled:opacity-50 disabled:cursor-not-allowed placeholder-stone-400"
            />
            {!hasAnswered && (
              <button
                onClick={handleSubmit}
                disabled={!userAnswer.trim()}
                className="w-full py-3.5 bg-[#2563eb] text-white rounded-xl font-semibold hover:bg-[#1d4ed8] transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                Submit Answer
              </button>
            )}
          </div>
        )}

        {showAnswer && (
          <div className="mt-6 animate-fade-in">
            <div className="bg-stone-50 rounded-xl p-6 mb-5 border border-stone-200">
              <p className="text-stone-500 text-sm mb-2 font-medium">Correct Answer</p>
              <p className="text-stone-800 text-lg">{currentCard.back}</p>
              {currentCard.context !== currentCard.back && (
                <p className="text-stone-500 text-sm mt-3">
                  <span className="text-stone-600">Context: </span>{currentCard.context}
                </p>
              )}
            </div>

            <p className="text-stone-500 text-center mb-3 font-medium">How hard was this?</p>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleRate('hard')}
                className="py-3.5 bg-red-50 text-red-700 rounded-xl font-medium hover:bg-red-100 transition border border-red-200"
              >
                Hard
              </button>
              <button
                onClick={() => handleRate('medium')}
                className="py-3.5 bg-amber-50 text-amber-700 rounded-xl font-medium hover:bg-amber-100 transition border border-amber-200"
              >
                Medium
              </button>
              <button
                onClick={() => handleRate('easy')}
                className="py-3.5 bg-emerald-50 text-emerald-700 rounded-xl font-medium hover:bg-emerald-100 transition border border-emerald-200"
              >
                Easy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}