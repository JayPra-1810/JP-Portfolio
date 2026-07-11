import React, { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 400);
          return 100;
        }
        return p + 2;
      });
    }, 25);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050810] flex flex-col items-center justify-center transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full border border-blue-500/20 animate-spin-slow flex items-center justify-center">
          <div className="w-18 h-18 rounded-full border border-cyan-400/10 animate-spin-reverse flex items-center justify-center p-2">
            <span className="text-xl font-bold text-white">
              <span className="text-blue-500">&lt;</span>JP<span className="text-blue-500">/&gt;</span>
            </span>
          </div>
        </div>
      </div>

      <div className="w-48 h-0.5 bg-white/5 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="font-mono text-xs text-slate-500 tracking-[0.3em] uppercase">
        Loading<span className="cursor-blink">_</span>
      </div>
    </div>
  );
}