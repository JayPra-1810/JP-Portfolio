import React, { useState } from 'react';
import { MapPin, Mail, Phone, Github, Linkedin, Send, CheckCircle } from 'lucide-react';
import { RevealSection } from './useScrollReveal';

const CONTACT_INFO = [
{ icon: <MapPin size={18} />, label: 'Location', value: 'Ahmedabad, Gujarat, India' },
{ icon: <Mail size={18} />, label: 'Email', value: 'jaykumar22784@gmail.com', href: 'mailto:jaykumar22784@gmail.com' },
{ icon: <Phone size={18} />, label: 'Phone', value: '+91 9408034662', href: 'tel:+919408034662' },
{ icon: <Github size={18} />, label: 'GitHub', value: 'JayPra-1810', href: 'https://github.com/JayPra-1810' },
{ icon: <Linkedin size={18} />, label: 'LinkedIn', value: 'jay-prajapati', href: 'https://www.linkedin.com/in/jay-prajapati-81887a413' }];


export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <RevealSection>
          

          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-12" />
        </RevealSection>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {CONTACT_INFO.map((item, i) =>
            <RevealSection key={item.label} delay={i * 100}>
                {item.href ?
              <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-start gap-4 glass gradient-border rounded-xl p-4 group hover:glow-blue transition-all duration-500">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono tracking-wider">{item.label}</div>
                      <div className="text-white text-sm mt-0.5">{item.value}</div>
                    </div>
                  </a> :

              <div className="flex items-start gap-4 glass gradient-border rounded-xl p-4">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono tracking-wider">{item.label}</div>
                      <div className="text-white text-sm mt-0.5">{item.value}</div>
                    </div>
                  </div>
              }
              </RevealSection>
            )}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <RevealSection delay={200}>
              <form onSubmit={handleSubmit} className="glass gradient-border rounded-2xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-slate-500 font-mono tracking-wider mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border-b border-slate-700 focus:border-blue-500 text-white text-sm py-3 outline-none transition-colors placeholder:text-slate-600"
                      placeholder="Your name" />
                    
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 font-mono tracking-wider mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-transparent border-b border-slate-700 focus:border-blue-500 text-white text-sm py-3 outline-none transition-colors placeholder:text-slate-600"
                      placeholder="your@email.com" />
                    
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 font-mono tracking-wider mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-transparent border-b border-slate-700 focus:border-blue-500 text-white text-sm py-3 outline-none transition-colors placeholder:text-slate-600"
                    placeholder="Subject" />
                  
                </div>
                <div>
                  <label className="block text-xs text-slate-500 font-mono tracking-wider mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border-b border-slate-700 focus:border-blue-500 text-white text-sm py-3 outline-none transition-colors resize-none placeholder:text-slate-600"
                    placeholder="Your message..." />
                  
                </div>
                <button
                  type="submit"
                  className={`inline-flex items-center gap-2 px-8 py-3 font-medium rounded-full transition-all duration-500 ${
                  sent ?
                  'bg-green-500/20 text-green-400 border border-green-500/30' :
                  'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-lg hover:shadow-blue-500/25'}`
                  }>
                  
                  {sent ?
                  <><CheckCircle size={18} /> Transmission Sent</> :

                  <><Send size={18} /> Send Message</>
                  }
                </button>
              </form>
            </RevealSection>
          </div>
        </div>
      </div>
    </section>);

}