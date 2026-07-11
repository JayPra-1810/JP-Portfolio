import React from 'react';
import { GraduationCap } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const COURSEWORK = [
'Data Structures', 'Database Management System', 'Object-Oriented Programming',
'Computer Networks', 'Operating Systems', 'Software Engineering', 'Web Technologies'];


export default function EducationSection() {
  return (
    <section id="education" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Edu<span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">cation</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <RevealSection delay={200}>
          <div className="relative flex gap-8 items-start max-w-3xl">
            {/* Timeline line */}
            <div className="hidden md:flex flex-col items-center pt-2">
              <div className="w-4 h-4 rounded-full bg-blue-500 glow-blue z-10" />
              <div className="w-px h-full bg-gradient-to-b from-blue-500 to-transparent" />
            </div>

            {/* Card */}
            <div className="flex-1 glass gradient-border rounded-2xl p-8 hover:glow-blue transition-all duration-500">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Bachelor of Science in Information Technology</h3>
                  <p className="text-blue-400 font-medium mt-1">Hemchandracharya North Gujarat University</p>
                  <div className="font-mono text-xs text-slate-500 tracking-wider mt-2">2023 – 2026</div>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Relevant Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {COURSEWORK.map((c) =>
                <span
                  key={c}
                  className="px-3 py-1.5 text-xs font-mono text-blue-300 bg-blue-500/10 rounded-lg border border-blue-500/10 hover:border-blue-500/30 transition-colors">
                  
                    {c}
                  </span>
                )}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>);

}