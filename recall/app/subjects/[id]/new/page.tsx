'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { getSubjects, createTopic, updateTopic, addCard } from '@/lib/storage';
import { generateCards } from '@/lib/card-generator';
import { Subject } from '@/lib/types';

type Method = 'scan' | 'type' | 'pdf';

export default function NewTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: subjectId } = use(params);
  const router = useRouter();
  const [subject, setSubject] = useState<Subject | null>(null);
  const [step, setStep] = useState<'method' | 'editor'>('method');
  const [method, setMethod] = useState<Method | null>(null);
  const [topicName, setTopicName] = useState('');
  const [notes, setNotes] = useState('');
  const [isOcrLoading, setIsOcrLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [cards, setCards] = useState<unknown[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = getSubjects().find((subj) => subj.id === subjectId);
    if (!s) router.push('/subjects');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSubject(s ?? null);
  }, [subjectId, router]);

  if (!subject) return null;

  const handleMethodSelect = (m: Method) => {
    setMethod(m);
    setStep('editor');
  };

  const handleOcr = async (file: File) => {
    setIsOcrLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/ocr', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.text) {
        setNotes((prev) => prev + (prev ? '\n\n' : '') + data.text);
      }
    } catch {
      alert('OCR failed. Try again or type manually.');
    }
    setIsOcrLoading(false);
  };

  const handleSave = async () => {
    if (!topicName.trim() || !notes.trim()) return;
    setIsSaving(true);

    try {
      const topic = createTopic(subjectId, topicName.trim(), notes.trim());

      const generated = await generateCards(notes, topic.id, subjectId);

      for (const card of generated) {
        addCard(
          topic.id,
          subjectId,
          card.type,
          card.front,
          card.back,
          card.context
        );
      }

      setCards(generated);
      setSaved(true);
    } catch (err) {
      alert('Card generation failed. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (saved) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#2563eb] to-emerald-400 flex items-center justify-center text-3xl shadow-lg shadow-blue-900/15">✨</div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Cards Generated!</h1>
          <p className="text-stone-500">
            {cards.length} challenges created from your notes
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 mb-6 border border-stone-200/80 shadow-sm shadow-stone-100/50">
          <h2 className="text-stone-800 font-semibold mb-4">Generated Cards Preview</h2>
          <div className="space-y-3">
            {cards.slice(0, 5).map((card: any, i: number) => (
              <div key={i} className="bg-stone-50 rounded-xl p-4 border border-stone-100">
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
                <p className="text-stone-800 text-sm">{card.front}</p>
              </div>
            ))}
            {cards.length > 5 && (
              <p className="text-stone-400 text-sm text-center">
                + {cards.length - 5} more cards
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => router.push(`/subjects/${subjectId}`)}
            className="flex-1 py-3 bg-stone-100 text-stone-700 rounded-xl font-medium hover:bg-stone-200 transition"
          >
            View Topic
          </button>
          <button
            onClick={() => router.push('/study')}
            className="flex-1 py-3 bg-[#2563eb] text-white rounded-xl font-medium hover:bg-[#1d4ed8] transition shadow-sm"
          >
            Start Review
          </button>
        </div>
      </div>
    );
  }

  if (step === 'method') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">New Topic</h1>
        <p className="text-stone-500 mb-8">How do you want to add your notes?</p>

        <div className="grid gap-4">
          <button
            onClick={() => handleMethodSelect('scan')}
            className="group bg-white rounded-2xl p-6 hover:bg-stone-50/80 transition-all duration-200 border border-stone-200/80 hover:border-stone-300/80 shadow-sm shadow-stone-100/50 hover:shadow-md text-left"
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">📷</div>
            <h3 className="text-stone-900 font-semibold text-lg mb-1">Scan Image</h3>
            <p className="text-stone-500 text-sm">Use OCR to extract text from handwritten or printed notes</p>
          </button>

          <button
            onClick={() => handleMethodSelect('type')}
            className="group bg-white rounded-2xl p-6 hover:bg-stone-50/80 transition-all duration-200 border border-stone-200/80 hover:border-stone-300/80 shadow-sm shadow-stone-100/50 hover:shadow-md text-left"
          >
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">✍️</div>
            <h3 className="text-stone-900 font-semibold text-lg mb-1">Type Notes</h3>
            <p className="text-stone-500 text-sm">Write or paste your notes directly into the editor</p>
          </button>

          <button
            disabled
            className="bg-stone-50 rounded-2xl p-6 text-left opacity-50 cursor-not-allowed border border-stone-100"
          >
            <div className="text-3xl mb-3">📄</div>
            <h3 className="text-stone-400 font-semibold text-lg mb-1">Upload PDF</h3>
            <p className="text-stone-400 text-sm">Coming soon</p>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button
        onClick={() => setStep('method')}
        className="text-stone-500 hover:text-stone-700 mb-6 flex items-center gap-2 text-sm font-medium"
      >
        <span>←</span> Back
      </button>

      <h1 className="text-2xl font-bold text-stone-900 mb-6">
        {method === 'scan' ? 'Scan Image' : 'Type Notes'}
      </h1>

      <div className="mb-5">
        <label className="text-stone-600 text-sm mb-2 block font-medium">Topic Name</label>
        <input
          type="text"
          value={topicName}
          onChange={(e) => setTopicName(e.target.value)}
          placeholder="e.g., Photosynthesis, World War II..."
          className="w-full bg-white text-stone-900 rounded-xl p-4 border-2 border-stone-200 focus:outline-none focus:border-[#2563eb]"
        />
      </div>

      {method === 'scan' && (
        <div className="mb-5">
          <label className="text-stone-600 text-sm mb-2 block font-medium">Upload Image</label>
          <div className="border-2 border-dashed border-stone-300 rounded-2xl p-6 text-center hover:border-[#2563eb] transition-colors">
            <input
              type="file"
              accept="image/*"
              id="ocr-upload"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleOcr(file);
              }}
            />
            <label htmlFor="ocr-upload" className="cursor-pointer">
              {isOcrLoading ? (
                <div className="text-stone-500">Processing image...</div>
              ) : (
                <>
                  <div className="text-4xl mb-2">📷</div>
                  <p className="text-stone-500">Click to upload or drag and drop</p>
                  <p className="text-stone-400 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
                </>
              )}
            </label>
          </div>
        </div>
      )}

      <div className="mb-6">
        <label className="text-stone-600 text-sm mb-2 block font-medium">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter your study notes here... You can paste text from documents or type manually."
          className="w-full bg-white text-stone-900 rounded-xl p-4 min-h-[300px] resize-y border-2 border-stone-200 focus:outline-none focus:border-[#2563eb] placeholder-stone-400"
        />
      </div>

      <button
        onClick={handleSave}
        disabled={!topicName.trim() || !notes.trim() || isSaving}
        className="w-full py-4 bg-[#2563eb] text-white rounded-xl font-semibold hover:bg-[#1d4ed8] transition disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
      >
        {isSaving ? 'Generating cards...' : 'Save & Generate Cards'}
      </button>
    </div>
  );
}