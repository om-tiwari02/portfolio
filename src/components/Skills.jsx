import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: "C++", level: 85 },
    { name: "Java", level: 75 },
    { name: "Data Structures & Algorithms", level: 80 },
    { name: "OOP Concepts", level: 85 },
    { name: "Frontend Development", level: 70 },
    { name: "Full Stack", level: 60 }
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-slate-950/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-black mb-4">
            My <span className="text-accent-primary">Skills</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center text-sm font-orbitron">
                <span className="text-slate-300 font-bold uppercase tracking-wider">{skill.name}</span>
                <span className="text-accent-primary">{skill.level}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full relative"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}} />
    </section>
  );
};

export default Skills;
