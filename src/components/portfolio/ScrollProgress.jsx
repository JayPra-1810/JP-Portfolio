import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'hero', label: '01' },
  { id: 'about', label: '02' },
  { id: 'education', label: '03' },
  { id: 'skills', label: '04' },
  { id: 'services', label: '05' },
  { id: 'projects', label: '06' },
  { id: 'achievements', label: '07' },
  { id: 'contact', label: '08' },
];

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-2">
      <div className="relative w-0.5 h-48 bg-white/5 rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 to-cyan-400 rounded-full transition-all duration-300"
          style={{ height: `${progress}%` }}
        />
      </div>
      <div className="flex flex-col gap-3 mt-4">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`font-mono text-[10px] tracking-widest transition-all duration-300 ${
              activeSection === s.id ? 'text-blue-400 scale-110' : 'text-slate-600 hover:text-slate-400'
            }`}
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}