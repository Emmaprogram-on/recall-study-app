'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getSubjects, getTopics, deleteSubject, getSubjectStats } from '@/lib/storage';
import { Topic, Subject } from '@/lib/types';

export default function SubjectDetailPage() {
  const params = useParams();
  const subjectId = params.id as string;
  const [subject, setSubject] = useState<Subject | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSubject(getSubject(subjectId));
    setTopics(getTopics(subjectId));
  }, [subjectId]);

  if (!subject) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p className="text-stone-500">Subject not found</p>
        <Link href="/subjects" className="text-[#0d9488] hover:underline mt-4 block font-medium">Back to subjects</Link>
      </div>
    );
  }

  const stats = getSubjectStats(subjectId);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/subjects" className="text-stone-500 hover:text-stone-700 mb-6 flex items-center gap-2 text-sm font-medium">
        <span>←</span> Subjects
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 rounded-full ring-2 ring-white shadow-sm" style={{ backgroundColor: subject.color }} />
          <h1 className="text-3xl font-bold text-stone-900">{subject.name}</h1>
        </div>
        <div className="flex gap-2">
          {confirmDelete ? (
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1.5 bg-stone-100 text-stone-600 rounded-lg text-sm font-medium hover:bg-stone-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteSubject(subjectId);
                  window.location.href = '/subjects';
                }}
                className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition"
              >
                Confirm
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 flex-1 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-2xl font-bold text-stone-900">{stats.topicCount}</p>
          <p className="text-stone-500 text-sm font-medium">Topics</p>
        </div>
        <div className="bg-white rounded-2xl p-5 flex-1 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-2xl font-bold text-stone-900">{stats.cardCount}</p>
          <p className="text-stone-500 text-sm font-medium">Cards</p>
        </div>
        <div className="bg-white rounded-2xl p-5 flex-1 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-2xl font-bold text-[#0d9488]">{stats.dueCount}</p>
          <p className="text-stone-500 text-sm font-medium">Due</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-stone-800">Topics</h2>
        <Link
          href={`/subjects/${subjectId}/new`}
          className="px-4 py-2 bg-[#0d9488] text-white rounded-xl font-medium hover:bg-[#115e59] transition shadow-sm"
        >
          + New Topic
        </Link>
      </div>

      {topics.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-stone-100 flex items-center justify-center text-2xl">📝</div>
          <p className="text-stone-500 mb-4">No topics yet</p>
          <Link
            href={`/subjects/${subjectId}/new`}
            className="px-6 py-2.5 bg-[#0d9488] text-white rounded-xl font-medium hover:bg-[#115e59] transition shadow-sm inline-block"
          >
            Create Your First Topic
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {topics.map((topic) => (
            <Link
              key={topic.id}
              href={`/subjects/${subjectId}/${topic.id}`}
              className="group block bg-white rounded-2xl p-5 hover:bg-stone-50/80 transition-all duration-200 border border-stone-200/80 hover:border-stone-300/80 shadow-sm shadow-stone-100/50 hover:shadow-md transition-lift"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-stone-900 font-semibold">{topic.name}</p>
                  <p className="text-stone-500 text-sm mt-1">
                    {topic.notes.split(/\s+/).filter(Boolean).length} words
                  </p>
                </div>
                <span className="text-stone-400 group-hover:text-stone-600 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function getSubject(id: string): Subject | null {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { getSubjects } = require('@/lib/storage');
  return getSubjects().find((s: Subject) => s.id === id) ?? null;
}