import React, { useState, useEffect } from 'react';

const TITLES = [
  'Software Developer',
  'Java Developer',
  'Full Stack Web Developer',
  'B.Sc. IT Graduate',
];

export default function TypingAnimation() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = TITLES[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setTitleIndex((titleIndex + 1) % TITLES.length);
        }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex]);

  const displayText = TITLES[titleIndex].substring(0, charIndex);

  return (
    <div className="font-mono text-sm md:text-base glass-strong inline-flex items-center px-4 py-2 rounded-lg">
      <span className="text-blue-400 mr-2">{'>'}</span>
      <span className="text-cyan-300">{displayText}</span>
      <span className="cursor-blink text-blue-400 ml-0.5">|</span>
    </div>
  );
}