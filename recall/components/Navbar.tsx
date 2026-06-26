'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  function NavLink({ href, label }: { href: string; label: string }) {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        className={`relative px-3 py-2 text-base font-medium rounded-lg transition-all duration-200 ${
          isActive
            ? 'text-[#2563eb] bg-blue-50'
            : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
        }`}
      >
        {label}
      </Link>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-stone-200/60">
      <div className="max-w-5xl mx-auto flex items-center px-4 sm:px-6 py-4">
        <div className="flex-1 flex items-center gap-5">
          <NavLink href="/dashboard" label="Home" />
          <NavLink href="/subjects" label="Subjects" />
        </div>

        <Link href="/dashboard" className="text-xl font-bold tracking-tight text-stone-900">
          Re<span className="text-[#2563eb]">Call</span>
        </Link>

        <div className="flex-1 flex items-center justify-end gap-5">
          <NavLink href="/study" label="Study" />
          <NavLink href="/feynman" label="Feynman" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;