import Link from 'next/link';
import Image from 'next/image';
import LandingNavbar from '@/components/landing/LandingNavbar';

const universities = [
  { name: 'MIT', initials: 'MIT' },
  { name: 'Harvard', initials: 'HARVARD' },
  { name: 'Princeton', initials: 'PRINCETON' },
  { name: 'Stanford', initials: 'BABCOCK' },
  { name: 'Oxford', initials: 'OXFORD' },
  { name: 'Cambridge', initials: 'CAMBRIDGE' },
];
 
const avatars = [
  { src: '/avatar-1.png', alt: 'Student 1' },
  { src: '/avatar-2.png', alt: 'Student 2' },
  { src: '/avatar-3.png', alt: 'Student 3' },
  { src: '/avatar-4.png', alt: 'Student 4' },
  { src: '/avatar-5.png', alt: 'Student 5' },
];

export default function LandingPage() {
  return (
    <>
      <LandingNavbar />

      <main>
        {/* Hero */}
        <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-mesh pointer-events-none" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-xl">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1]">
                  Study smarter with{' '}
                  <span className="text-[#2563eb]">active ReCall</span>
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-stone-500 leading-relaxed max-w-lg">
                  Turn your notes into smart flashcards, master any subject with spaced
                  repetition, and explain topics like a teacher using the Feynman technique.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-stone-700 font-semibold rounded-xl border border-stone-200 hover:border-stone-300 hover:bg-stone-50 transition shadow-sm text-lg"
                  >
                    Try it out now!
                  </Link>
                  <Link
                    href="/sign-in"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-[#2563eb] text-white font-semibold rounded-xl hover:bg-[#1d4ed8] transition shadow-lg shadow-blue-500/25 text-lg"
                  >
                    Start Learning
                  </Link>
                </div>
              </div>
              <div className="hidden lg:flex justify-center">
                <Image
                  src="/Studying-pana.svg"
                  alt="Student studying"
                  width={450}
                  height={450}
                  className="w-full max-w-md"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-12 border-y border-stone-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="flex -space-x-3">
                {avatars.map((avatar, i) => (
                  <div
                    key={i}
                    className="w-11 h-11 rounded-full bg-gradient-to-br from-stone-300 to-stone-400 ring-2 ring-white flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="text-stone-500 text-sm sm:text-base">
                <span className="font-semibold text-stone-800">Used by over 5k students</span> globally
              </p>
            </div>
          </div>
        </section>

        {/* Trusted Universities */}
        <section className="py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-8">
              Trusted by students at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {universities.map((uni) => (
                <span
                  key={uni.name}
                  className="text-lg sm:text-xl font-bold text-stone-300 tracking-widest"
                >
                  {uni.initials}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
                Everything you need to <span className="text-[#2563eb]">master</span> any subject
              </h2>
              <p className="mt-4 text-lg text-stone-500 max-w-2xl mx-auto">
                A complete toolkit built around how your brain actually learns — active recall, spaced repetition, and self-explanation.
              </p>
            </div>
            <div className="relative rounded-3xl overflow-hidden border border-stone-200/80 shadow-2xl shadow-stone-900/10">
              <Image
                src="/Screenshot%202026-06-11%20103823.jpg"
                alt="ReCall Dashboard Preview"
                width={1920}
                height={1080}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none" />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-white border-y border-stone-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">How ReCall works</h2>
              <p className="mt-4 text-lg text-stone-500 max-w-2xl mx-auto">
                Turn scattered notes into long-term memory in four simple steps.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  title: 'Upload notes',
                  desc: 'Paste text, type ideas, or upload images. Our OCR extracts the key content instantly.',
                },
                {
                  step: '02',
                  title: 'Generate cards',
                  desc: 'ReCall creates fill-in-the-blank, short answer, and true/false challenges from your material.',
                },
                {
                  step: '03',
                  title: 'Review daily',
                  desc: 'SM-2 spaced repetition schedules reviews right when you are about to forget.',
                },
                {
                  step: '04',
                  title: 'Explain out loud',
                  desc: 'Use Feynman mode to teach the topic back and identify hidden gaps in understanding.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-stone-200/80 p-6 bg-[#fafaf9] hover:border-[#2563eb]/30 transition"
                >
                  <span className="text-4xl font-black text-[#2563eb]/20">{item.step}</span>
                  <h3 className="mt-4 text-lg font-bold text-stone-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-stone-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why ReCall */}
        <section id="about" className="py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
                  Built for <span className="text-[#2563eb]">real learning</span>, not just memorization
                </h2>
                <p className="mt-6 text-lg text-stone-500 leading-relaxed">
                  Most apps ask you to flip digital flashcards until you guess right. ReCall flips the script: it forces you to retrieve ideas from memory, explain them in your own words, and review at scientifically optimal intervals.
                </p>
                <ul className="mt-8 space-y-4">
                  {[
                    'Adaptive spaced repetition based on SM-2',
                    'AI-powered generation from notes and images',
                    'Feynman technique for deep understanding',
                    'Clear mastery map for every subject',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3 text-stone-700">
                      <span className="mt-1 w-5 h-5 rounded-full bg-[#2563eb]/10 flex items-center justify-center shrink-0">
                        <svg className="w-3 h-3 text-[#2563eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-base font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { value: '5k+', label: 'Active students' },
                  { value: '2M+', label: 'Cards reviewed' },
                  { value: '92%', label: 'Reported retention' },
                  { value: '4.9/5', label: 'Student rating' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl bg-white border border-stone-200/80 p-6 text-center shadow-sm shadow-stone-200/40"
                  >
                    <p className="text-3xl font-bold text-[#2563eb]">{stat.value}</p>
                    <p className="mt-1 text-sm text-stone-500 font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* For Students */}
        <section id="for-students" className="py-24 bg-[#eff6ff]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">Made for students who want more</h2>
              <p className="mt-4 text-lg text-stone-500 max-w-2xl mx-auto">
                Whether you are prepping for exams or learning a new skill, ReCall adapts to your goals.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Exam prep',
                  desc: 'Turn lecture slides and textbook chapters into targeted review sessions that prioritize weak areas.',
                },
                {
                  title: 'Language learning',
                  desc: 'Build vocabulary retention with retrieval prompts and spaced intervals instead of passive re-reading.',
                },
                {
                  title: 'Self-study',
                  desc: 'Keep yourself accountable with streak tracking, session history, and a visual mastery dashboard.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-3xl bg-white p-8 border border-stone-200/80 shadow-sm shadow-stone-200/40 hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#2563eb] flex items-center justify-center mb-5">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">{card.title}</h3>
                  <p className="mt-3 text-stone-500 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">Ready to start learning smarter?</h2>
            <p className="mt-4 text-lg text-stone-500">
              Join thousands of students using ReCall to remember more in less time.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-[#2563eb] text-white font-semibold rounded-xl hover:bg-[#1d4ed8] transition shadow-lg shadow-blue-500/25 text-lg"
              >
                Start Learning Free
              </Link>
              <a
                href="mailto:eyitayogbolahan@gmail.com"
                className="inline-flex items-center justify-center px-16 py-3.5 bg-white text-stone-700 font-semibold rounded-xl border border-stone-200 hover:border-stone-300 hover:bg-stone-50 transition shadow-sm text-lg"
              >
                Contact Us
              </a>
            </div>
            <p className="mt-6 text-sm text-stone-400">
              Questions? Reach out at{' '}
              <a href="mailto:eyitayogbolahan@gmail.com" className="text-[#2563eb] font-medium hover:underline">
                eyitayogbolahan@gmail.com
              </a>
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200/80 py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-stone-900">
              Re<span className="text-[#2563eb]">Call</span>
            </Link>
            <p className="text-sm text-stone-400">
              © {new Date().getFullYear()} ReCall. Built for better learning.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
