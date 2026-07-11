import React from 'react';
import { Globe, Smartphone, Coffee, Database, Layout, Code } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const SERVICES = [
{ icon: <Globe size={28} />, title: 'Full Stack Web Development', desc: 'End-to-end web application development using modern front-end and back-end technologies.' },
{ icon: <Smartphone size={28} />, title: 'Responsive Website Development', desc: 'Mobile-first, fully responsive websites that look stunning on every device.' },
{ icon: <Coffee size={28} />, title: 'Java Application Development', desc: 'Robust Java applications leveraging OOP principles and design patterns.' },
{ icon: <Code size={28} />, title: 'PHP & MySQL Development', desc: 'Dynamic server-side applications with secure database integration.' },
{ icon: <Database size={28} />, title: 'Database Design', desc: 'Efficient, normalized database architectures for scalable applications.' },
{ icon: <Layout size={28} />, title: 'Front-End Development', desc: 'Beautiful, interactive user interfaces with modern CSS and JavaScript.' }];


export default function ServicesSection() {
  return (
    <section id="services" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            What I <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Offer</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) =>
          <RevealSection key={svc.title} delay={i * 100}>
              <div
              className="glass gradient-border rounded-2xl p-8 group transition-all duration-500 hover:glow-blue h-full relative overflow-hidden"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
              }}>
              
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-[lightSweep_1.5s_ease-in-out]" />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 w-fit mb-5 group-hover:bg-blue-500/20 transition-colors">
                  {svc.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{svc.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            </RevealSection>
          )}
        </div>
      </div>
    </section>);

}