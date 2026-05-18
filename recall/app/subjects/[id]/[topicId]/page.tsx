'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { getSubjects, getTopics, getCards, updateTopic, deleteTopic, getTopicStats } from '@/lib/storage';
import { Subject, Topic, Card } from '@/lib/types';

export default function TopicDetailPage({ params }: { params: Promise<{ id: string; topicId: string }> }) {
  const { id: subjectId, topicId } = use(params);
  const router = useRouter();
  const [subject, setSubject] = useState<Subject | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const s = getSubjects().find((subj) => subj.id === subjectId);
    const t = getTopics().find((tp) => tp.id === topicId);
    if (!s || !t) {
      router.push(`/subjects/${subjectId}`);
      return;
    }
    setSubject(s);
    setTopic(t);
    setEditName(t.name);
    setEditNotes(t.notes);
    setCards(getCards(topicId));
  }, [subjectId, topicId, router]);

  if (!subject || !topic) return null;

  const stats = getTopicStats(topicId);

  const handleSave = () => {
    if (!editName.trim() || !editNotes.trim()) return;
    setIsSaving(true);
    updateTopic(topicId, { name: editName.trim(), notes: editNotes.trim() });
    setTopic({ ...topic, name: editName.trim(), notes: editNotes.trim() });
    setIsEditing(false);
    setIsSaving(false);
  };

  const handleDelete = () => {
    if (confirm('Delete this topic and all its cards?')) {
      deleteTopic(topicId);
      router.push(`/subjects/${subjectId}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href={`/subjects/${subjectId}`} className="text-stone-500 hover:text-stone-700 mb-6 flex items-center gap-2 text-sm font-medium">
        <span>←</span> {subject.name}
      </Link>

      <div className="flex items-start justify-between mb-6">
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="bg-white text-stone-900 text-2xl font-bold rounded-xl p-2 border-2 border-stone-200 focus:outline-none focus:border-[#0d9488]"
          />
        ) : (
          <h1 className="text-2xl font-bold text-stone-900">{topic.name}</h1>
        )}
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={() => { setIsEditing(false); setEditName(topic.name); setEditNotes(topic.notes); }}
                className="px-3 py-1.5 bg-stone-100 text-stone-600 rounded-lg text-sm font-medium hover:bg-stone-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-3 py-1.5 bg-[#0d9488] text-white rounded-lg text-sm font-medium hover:bg-[#115e59] transition"
              >
                Save
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 py-1.5 bg-stone-100 text-stone-600 rounded-lg text-sm font-medium hover:bg-stone-200 transition"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 flex-1 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-2xl font-bold text-stone-900">{cards.length}</p>
          <p className="text-stone-500 text-sm font-medium">Cards</p>
        </div>
        <div className="bg-white rounded-2xl p-5 flex-1 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-2xl font-bold text-[#0d9488]">{stats.due}</p>
          <p className="text-stone-500 text-sm font-medium">Due</p>
        </div>
        <div className="bg-white rounded-2xl p-5 flex-1 text-center border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <p className="text-2xl font-bold text-emerald-700">{stats.mastery}%</p>
          <p className="text-stone-500 text-sm font-medium">Mastery</p>
        </div>
      </div>

      {isEditing ? (
        <div className="mb-6">
          <label className="text-stone-600 text-sm mb-2 block font-medium">Notes</label>
          <textarea
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
            className="w-full bg-white text-stone-800 rounded-xl p-4 min-h-[300px] resize-y border-2 border-stone-200 focus:outline-none focus:border-[#0d9488]"
          />
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 mb-6 border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <h2 className="text-stone-800 font-semibold mb-3">Notes</h2>
          <p className="text-stone-700 whitespace-pre-wrap leading-relaxed">{topic.notes}</p>
        </div>
      )}

      <h2 className="text-lg font-semibold text-stone-800 mb-4">Cards ({cards.length})</h2>
      {cards.length === 0 ? (
        <p className="text-stone-500">No cards yet</p>
      ) : (
        <div className="space-y-3">
          {cards.map((card) => (
            <div key={card.id} className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-sm shadow-stone-100/50">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  card.type === 'fill-blank' ? 'bg-teal-50 text-teal-700' :
                  card.type === 'explain' ? 'bg-violet-50 text-violet-700' :
                  card.type === 'true-false' ? 'bg-amber-50 text-amber-700' :
                  'bg-emerald-50 text-emerald-700'
                }`}>
                  {card.type.replace('-', ' ')}
                </span>
              </div>
              <p className="text-stone-800 text-sm font-medium">{card.front}</p>
              <p className="text-stone-500 text-sm mt-2 font-medium">Answer: <span className="text-stone-700">{card.back}</span></p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Link({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const router = require('next/navigation').useRouter();
  return (
    <a href={href} onClick={(e) => { e.preventDefault(); router.push(href); }} className={className}>
      {children}
    </a>
  );
}

function getTopic(id: string): Topic | null {
  const { getTopics } = require('@/lib/storage');
  return getTopics().find((t: Topic) => t.id === id) ?? null;
}