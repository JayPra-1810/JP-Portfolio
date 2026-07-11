import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const PROJECT1_IMG = 'https://media.base44.com/images/public/6a51cb0dd9b950aa81555b73/2f8261e41_generated_cce63faf.png';
const PROJECT2_IMG = 'https://media.base44.com/images/public/6a51cb0dd9b950aa81555b73/d13128c8e_generated_54a8bfb5.png';

const PROJECTS = [
{
  title: 'Online Education System',
  desc: 'A role-based web application developed using HTML, CSS, JavaScript, PHP, and MySQL.',
  image: PROJECT1_IMG,
  features: ['Student Management', 'Faculty Management', 'Course Management', 'Secure Login', 'Admin Dashboard', 'Faculty Dashboard', 'Student Dashboard', 'CRUD Operations', 'Profile Management', 'Responsive Design'],
  tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  github: 'https://github.com/JayPra-1810',
  live: null
},
{
  title: 'Personal Portfolio Website',
  desc: 'A modern responsive portfolio website showcasing projects, skills, education, and contact information.',
  image: PROJECT2_IMG,
  features: ['Responsive Design', 'Dark Theme', 'Modern UI', 'Animations', 'SEO Friendly', 'GitHub Integration'],
  tech: ['HTML', 'CSS', 'JavaScript', 'React'],
  github: 'https://github.com/JayPra-1810',
  live: null
}];


export default function ProjectsSection() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="space-y-16">
          {PROJECTS.map((project, i) =>
          <RevealSection key={project.title} delay={i * 200}>
              <div className="glass gradient-border rounded-3xl overflow-hidden group">
                <div className="grid lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#050810]/80 hidden lg:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050810] to-transparent lg:hidden" />
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-10 space-y-5">
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{project.desc}</p>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Key Features</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.features.map((f) =>
                      <span key={f} className="px-2.5 py-1 text-xs text-slate-300 bg-white/5 rounded-md">
                            {f}
                          </span>
                      )}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) =>
                      <span key={t} className="px-3 py-1.5 text-xs font-mono text-blue-300 bg-blue-500/10 rounded-lg border border-blue-500/10">
                            {t}
                          </span>
                      )}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-full transition-all duration-300 border border-white/10 hover:border-white/20">
                      
                        <Github size={16} /> GitHub
                      </a>
                      <button
                      disabled
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 text-slate-500 text-sm font-medium rounded-full border border-white/5 cursor-not-allowed">
                      
                        <ExternalLink size={16} /> Coming Soon
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          )}
        </div>
      </div>
    </section>);

}