import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const tags = [
    "C++", "Java", "DSA", "OOP", "Frontend Dev", "Full Stack", "Startups", "Problem Solving"
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-slate-950/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-black mb-4">
            About <span className="text-accent-primary">Me</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-slate-300 leading-relaxed"
          >
            <p className="glass-card p-8 rounded-2xl border-l-4 border-l-accent-primary">
              Hey! I'm <strong className="text-white">Om Tiwari</strong>, a 2nd-year Computer Science student at 
              <span className="text-accent-primary font-semibold ml-1">OIST (Oriental Institute of Science & Technology)</span>.
              I'm passionate about building products that matter — from AI-powered safety systems to social-impact platforms.
            </p>
            <p>
              My interests lie at the intersection of <span className="text-white font-medium">Full Stack Development</span> 
              and <span className="text-white font-medium">Startups</span>. I love turning ideas into working software fast.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-4"
          >
            {tags.map((tag, idx) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 247, 255, 0.1)' }}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-slate-300 text-sm font-medium cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
