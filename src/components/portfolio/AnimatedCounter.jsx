import React, { useState, useEffect } from 'react';
import { useScrollReveal } from './useScrollReveal';

export default function AnimatedCounter({ end, suffix = '', label, icon }) {
  const [ref, isVisible] = useScrollReveal(0.3);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const step = Math.max(1, Math.floor(end / (duration / 30)));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={ref} className="glass gradient-border rounded-2xl p-6 text-center group hover:glow-blue transition-all duration-500">
      <div className="text-3xl mb-3">{icon}</div>
      <div className="text-3xl md:text-4xl font-bold text-white glow-text">
        {count}{suffix}
      </div>
      <div className="text-sm text-slate-400 mt-2 font-mono tracking-wider uppercase">{label}</div>
    </div>
  );
}