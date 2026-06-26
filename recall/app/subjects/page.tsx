'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getSubjects } from '@/lib/storage';
import { Subject } from '@/lib/types';

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#3b82f6');

  useEffect(() => {
    setSubjects(getSubjects());
  }, []);

  const handleCreate = () => {
    if (!newName.trim()) return;
    const { createSubject } = require('@/lib/storage');
    createSubject(newName.trim(), selectedColor);
    setSubjects(getSubjects());
    setNewName('');
    setSelectedColor('#3b82f6');
    setShowModal(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Subjects</h1>
          <p className="text-stone-500 mt-1">Organize your study material</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm"
        >
          + New Subject
        </button>
      </div>

      {subjects.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200/80 shadow-sm">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-stone-100 flex items-center justify-center text-3xl">📚</div>
          <p className="text-stone-500 mb-4">No subjects yet</p>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-2.5 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm"
          >
            Create Your First Subject
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              href={`/subjects/${subject.id}`}
              className="group flex items-center gap-4 bg-white rounded-2xl p-5 hover:bg-stone-50/80 transition-all duration-200 border border-stone-200/80 hover:border-stone-300/80 shadow-sm shadow-stone-100/50 hover:shadow-md transition-lift"
            >
              <div
                className="w-4 h-4 rounded-full flex-shrink-0 ring-2 ring-white shadow-sm"
                style={{ backgroundColor: subject.color }}
              />
              <span className="text-stone-900 font-semibold text-lg">{subject.name}</span>
              <span className="ml-auto text-stone-400 group-hover:text-stone-600 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-stone-900/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl shadow-stone-900/10 animate-fade-in">
            <h2 className="text-xl font-bold text-stone-900 mb-6">New Subject</h2>

            <div className="mb-5">
              <label className="text-stone-600 text-sm mb-2 block font-medium">Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Biology, History..."
                className="w-full bg-stone-50 text-stone-900 rounded-xl p-3.5 border-2 border-stone-100 focus:outline-none focus:border-[#2563eb] placeholder-stone-400"
              />
            </div>

            <div className="mb-6">
              <label className="text-stone-600 text-sm mb-3 block font-medium">Color</label>
              <div className="flex gap-2 flex-wrap">
                {['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-9 h-9 rounded-xl transition-all duration-200 ${selectedColor === color ? 'ring-2 ring-offset-2 ring-[#2563eb] scale-110' : 'hover:scale-105'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 bg-stone-100 text-stone-700 rounded-xl font-medium hover:bg-stone-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                disabled={!newName.trim()}
                className="flex-1 py-3 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition disabled:opacity-50"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}