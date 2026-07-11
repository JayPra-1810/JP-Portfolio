import React from 'react';
import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-6 mb-12">
          <p className="text-slate-400 text-lg">Thank you for visiting my portfolio.</p>
          <p className="text-xl font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Let's build something amazing together.
          </p>

          <div className="flex justify-center gap-4 pt-4">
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
        </div>

        {/* Terminal-style footer */}
        <div className="glass rounded-xl p-4 font-mono text-xs text-slate-600 text-center space-y-1">
          <div>JAY_PRAJAPATI_PORTFOLIO_V2.0.26_STABLE</div>
          <div>© 2026 Jay Prajapati. All Rights Reserved.</div>
          
        </div>
      </div>

      {/* Back to top */}
      <a
        href="#hero"
        className="fixed bottom-8 right-8 p-3 glass rounded-full text-blue-400 hover:glow-blue transition-all duration-300 hover:-translate-y-1 z-50">
        
        <ArrowUp size={20} />
      </a>
    </footer>);

}