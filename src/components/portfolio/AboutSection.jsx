import React from 'react';
import { Zap, Users, Brain, Heart, BookOpen } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const ABOUT_IMG = 'https://media.base44.com/images/public/6a51cb0dd9b950aa81555b73/2ed7bf663_generated_d823ffde.png';

const STRENGTHS = [
{ icon: <Zap size={18} />, label: 'Quick Learner', desc: 'Rapidly adapts to new technologies and frameworks' },
{ icon: <Users size={18} />, label: 'Team Player', desc: 'Thrives in collaborative development environments' },
{ icon: <Brain size={18} />, label: 'Analytical Thinking', desc: 'Strong problem-solving and logical reasoning' },
{ icon: <Heart size={18} />, label: 'Passion for Tech', desc: 'Genuinely driven by curiosity and innovation' },
{ icon: <BookOpen size={18} />, label: 'Continuous Learner', desc: 'Always expanding knowledge and skill sets' }];


export default function AboutSection() {
  return (
    <section id="about" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <RevealSection delay={200}>
            <div className="relative rounded-2xl overflow-hidden glow-blue">
              <img src={ABOUT_IMG} alt="Abstract technology visualization" className="w-full rounded-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-transparent" />
            </div>
          </RevealSection>

          <div className="space-y-6">
            <RevealSection delay={300}>
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm <span className="text-white font-semibold">Jay Prajapati</span>, a B.Sc. Information Technology graduate passionate about software development, web technologies, databases, and problem-solving.
              </p>
              <p className="text-slate-400 leading-relaxed mt-4">
                With a strong foundation in both front-end and back-end development, I'm eager to contribute to real-world software development teams where I can apply my technical skills while learning from experienced professionals.
              </p>
            </RevealSection>

            <div className="space-y-3 pt-4">
              {STRENGTHS.map((s, i) =>
              <RevealSection key={s.label} delay={400 + i * 100}>
                  <div className="flex items-start gap-4 glass gradient-border rounded-xl p-4 group hover:glow-blue transition-all duration-500">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                      {s.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm">{s.label}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                </RevealSection>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}