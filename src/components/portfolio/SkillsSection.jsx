import React, { useState } from 'react';
import { Code, Globe, Layers, Database, GitBranch, Monitor, MessageCircle } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const CATEGORIES = [
{
  title: 'Programming Languages',
  icon: <Code size={20} />,
  skills: [
  { name: 'Java', level: 85 },
  { name: 'Python', level: 70 },
  { name: 'JavaScript', level: 75 },
  { name: 'C', level: 65 },
  { name: 'C++', level: 60 },
  { name: 'C#', level: 55 },
  { name: 'SQL', level: 80 }]

},
{
  title: 'Web Technologies',
  icon: <Globe size={20} />,
  skills: [
  { name: 'HTML5', level: 90 },
  { name: 'CSS3', level: 85 },
  { name: 'JavaScript', level: 75 },
  { name: 'PHP', level: 70 }]

},
{
  title: 'Frameworks & Libraries',
  icon: <Layers size={20} />,
  skills: [
  { name: 'Bootstrap', level: 80 },
  { name: 'Node.js', level: 40 },
  { name: 'NumPy', level: 50 },
  { name: 'Pandas', level: 50 },
  { name: 'ASP.NET', level: 45 }]

},
{
  title: 'Database',
  icon: <Database size={20} />,
  skills: [
  { name: 'MySQL', level: 80 },
  { name: 'MongoDB', level: 35 }]

},
{
  title: 'Tools',
  icon: <GitBranch size={20} />,
  skills: [
  { name: 'Git', level: 70 },
  { name: 'GitHub', level: 75 },
  { name: 'VS Code', level: 90 },
  { name: 'IntelliJ IDEA', level: 70 },
  { name: 'WampServer', level: 65 }]

},
{
  title: 'Operating Systems',
  icon: <Monitor size={20} />,
  skills: [
  { name: 'Windows', level: 90 },
  { name: 'Ubuntu Linux', level: 55 }]

},
{
  title: 'Soft Skills',
  icon: <MessageCircle size={20} />,
  skills: [
  { name: 'Communication', level: 85 },
  { name: 'Problem Solving', level: 90 },
  { name: 'Teamwork', level: 85 },
  { name: 'Adaptability', level: 80 },
  { name: 'Decision Making', level: 75 },
  { name: 'Time Management', level: 80 },
  { name: 'Quick Learning', level: 90 }]

}];


function SkillBar({ name, level, isVisible }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-slate-300 font-medium">{name}</span>
        <span className="text-blue-400 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
          style={{ width: isVisible ? `${level}%` : '0%', animation: isVisible ? 'fillBar 1.5s ease-out' : 'none' }} />
        
      </div>
    </div>);

}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Tech <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) =>
          <RevealSection key={cat.title} delay={i * 100}>
              <div
              className={`glass gradient-border rounded-2xl p-6 group transition-all duration-500 hover:glow-blue cursor-pointer ${
              activeCategory === i ? 'ring-1 ring-blue-500/40' : ''}`
              }
              onClick={() => setActiveCategory(activeCategory === i ? null : i)}
              style={{ transformStyle: 'preserve-3d' }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
              }}>
              
                {/* Light sweep effect on hover */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-[lightSweep_1.5s_ease-in-out]" />
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                    {cat.icon}
                  </div>
                  <h3 className="text-white font-semibold text-sm">{cat.title}</h3>
                </div>

                <div className="space-y-3">
                  {cat.skills.map((skill) =>
                <SkillBar key={skill.name} name={skill.name} level={skill.level} isVisible={true} />
                )}
                </div>
              </div>
            </RevealSection>
          )}
        </div>
      </div>
    </section>);

}