import React from 'react';
import { Github, Linkedin, Mail, Phone, Download, Eye, MessageSquare, Briefcase } from 'lucide-react';
import TypingAnimation from './TypingAnimation';
import AnimatedCounter from './AnimatedCounter';
import { RevealSection } from './useScrollReveal';

const HERO_IMG = 'https://media.base44.com/images/public/6a51cb0dd9b950aa81555b73/5148bee96_generated_2fbb8cf9.png';
const SPHERE_IMG = 'https://media.base44.com/images/public/6a51cb0dd9b950aa81555b73/9b8141061_generated_23f3faaa.png';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
        <img src={SPHERE_IMG} alt="" className="absolute top-10 right-0 w-[500px] opacity-10 animate-float hidden xl:block" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-3 space-y-6">
            <RevealSection>
              

              
            </RevealSection>

            <RevealSection delay={100}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to Work
              </div>
            </RevealSection>

            <RevealSection delay={200}>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
                Jay<br />
                <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Prajapati
                </span>
              </h1>
            </RevealSection>

            <RevealSection delay={300}>
              <TypingAnimation />
            </RevealSection>

            <RevealSection delay={400}>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl">
                Passionate Software Developer with a strong foundation in Java, Python, PHP, MySQL, HTML, CSS, and JavaScript. I enjoy building responsive web applications, solving real-world problems, and continuously learning modern technologies.
              </p>
            </RevealSection>

            <RevealSection delay={500}>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5">
                  
                  <Download size={16} /> Download Resume
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 glass gradient-border text-white font-medium rounded-full hover:bg-white/5 transition-all duration-300 hover:-translate-y-0.5">
                  
                  <Eye size={16} /> View Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 glass gradient-border text-white font-medium rounded-full hover:bg-white/5 transition-all duration-300 hover:-translate-y-0.5">
                  
                  <MessageSquare size={16} /> Contact Me
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5">
                  
                  <Briefcase size={16} /> Hire Me
                </a>
              </div>
            </RevealSection>

            <RevealSection delay={600}>
              <div className="flex items-center gap-4 pt-4">
                <a href="https://github.com/JayPra-1810" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl text-slate-400 hover:text-blue-400 hover:glow-blue transition-all duration-300">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/jay-prajapati-81887a413" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-xl text-slate-400 hover:text-blue-400 hover:glow-blue transition-all duration-300">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:jaykumar22784@gmail.com" className="p-3 glass rounded-xl text-slate-400 hover:text-blue-400 hover:glow-blue transition-all duration-300">
                  <Mail size={20} />
                </a>
                <a href="tel:+919408034662" className="p-3 glass rounded-xl text-slate-400 hover:text-blue-400 hover:glow-blue transition-all duration-300">
                  <Phone size={20} />
                </a>
              </div>
            </RevealSection>
          </div>

          {/* Right – Profile */}
          <div className="lg:col-span-2 flex justify-center">
            <RevealSection delay={300}>
              <div className="relative">
                {/* Rotating rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 md:w-72 md:h-72 rounded-full border border-cyan-400/10 animate-spin-reverse" />
                </div>
                {/* Profile image */}
                

                
                {/* Status badge */}
                

                
              </div>
            </RevealSection>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
          <AnimatedCounter end={2} suffix="+" label="Projects" icon="🚀" />
          <AnimatedCounter end={10} suffix="+" label="Technologies" icon="⚡" />
          <AnimatedCounter end={2026} suffix="" label="Graduate" icon="🎓" />
          <AnimatedCounter end={100} suffix="+" label="Coding Hours" icon="💻" />
        </div>
      </div>
    </section>);

}