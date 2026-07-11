import React from 'react';
import { Award, Target, Rocket, BookOpen, Cpu, Code2 } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const ACHIEVEMENTS = [
{ icon: <Award size={22} />, text: 'Successfully completed B.Sc. Information Technology.' },
{ icon: <Rocket size={22} />, text: 'Built a complete Online Education System.' },
{ icon: <Code2 size={22} />, text: 'Developed a modern responsive portfolio website.' },
{ icon: <Cpu size={22} />, text: 'Strong understanding of Object-Oriented Programming.' },
{ icon: <BookOpen size={22} />, text: 'Continuously learning Artificial Intelligence and Software Development.' }];


const LEARNING = [
'Java Collections Framework',
'Spring Boot',
'Data Structures & Algorithms',
'Artificial Intelligence',
'Advanced SQL',
'Git & GitHub Best Practices'];


export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Achievements */}
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Achieve<span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">ments</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {ACHIEVEMENTS.map((a, i) =>
          <RevealSection key={i} delay={i * 100}>
              <div className="glass gradient-border rounded-2xl p-6 group hover:glow-blue transition-all duration-500 h-full flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  {a.icon}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{a.text}</p>
              </div>
            </RevealSection>
          )}
        </div>

        {/* Current Learning */}
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Currently <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Learning</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEARNING.map((item, i) =>
          <RevealSection key={item} delay={i * 100}>
              <div className="glass gradient-border rounded-xl p-5 flex items-center gap-4 group hover:glow-blue transition-all duration-500">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                <span className="text-slate-300 text-sm font-medium">{item}</span>
                <span className="ml-auto text-[10px] font-mono text-slate-600 uppercase tracking-wider">In Progress</span>
              </div>
            </RevealSection>
          )}
        </div>

        {/* Career Objective */}
        <RevealSection delay={200}>
          <div className="mt-24 glass gradient-border rounded-3xl p-10 md:p-14 text-center max-w-3xl mx-auto glow-blue">
            

            
            <Target size={32} className="mx-auto text-blue-400 mb-6" />
            <p className="text-slate-300 text-lg leading-relaxed">
              To obtain an entry-level Software Developer position where I can apply my technical skills in Java, web development, and database management while learning from experienced professionals and contributing to impactful software solutions.
            </p>
          </div>
        </RevealSection>
      </div>
    </section>);

}