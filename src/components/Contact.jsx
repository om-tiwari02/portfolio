import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

const Contact = () => {
  const contactLinks = [
    { name: "Email", icon: <Mail />, href: "mailto:som91094@gmail.com", value: "som91094@gmail.com" },
    { name: "GitHub", icon: <Github />, href: "https://github.com/anonymous-ai02", value: "anonymous-ai02" },
    { name: "LinkedIn", icon: <Linkedin />, href: "https://www.linkedin.com/in/om-tiwari-6898432a3", value: "Om Tiwari" },
    { name: "Instagram", icon: <Instagram />, href: "https://www.instagram.com/kaizen_.18", value: "@kaizen_.18" }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-black mb-4">
            Get In <span className="text-accent-primary">Touch</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent-primary rounded-full mb-6" />
          <p className="text-slate-400 text-lg">Let's build something awesome together.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              className="flex flex-col items-center p-8 bg-slate-950/50 border border-white/5 rounded-3xl group transition-all"
            >
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-accent-primary group-hover:scale-110 transition-all mb-4">
                {link.icon}
              </div>
              <span className="text-sm font-orbitron font-bold text-slate-300 mb-1">{link.name}</span>
              <span className="text-xs text-slate-500 truncate max-w-full">{link.value}</span>
            </motion.a>
          ))}
        </div>

        <footer className="mt-24 pt-12 border-t border-white/5 text-slate-500 text-sm">
          <p>
            Crafted with <span className="text-accent-primary font-mono tracking-tighter">❮/❯</span> by 
            <span className="text-slate-300 font-orbitron ml-1">Om Tiwari</span> &copy; 2025
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
