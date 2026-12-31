import React from 'react';
import { motion } from 'framer-motion';

const Journal: React.FC = () => {
  const entries = [
    { title: "The Art of Simplicity", date: "Oct 20, 2023", time: "4 min", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=200&auto=format&fit=crop" },
    { title: "Future of Web Interaction", date: "Sep 15, 2023", time: "6 min", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&auto=format&fit=crop" },
    { title: "Building Scalable Systems", date: "Aug 02, 2023", time: "5 min", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=200&auto=format&fit=crop" },
    { title: "Nuance in Product Design", date: "Jul 28, 2023", time: "8 min", img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=200&auto=format&fit=crop" },
  ];

  return (
    <section className="bg-bg py-24 px-6 md:px-10 lg:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-text-primary">
              Recent <span className="italic font-display text-text-primary/60">thoughts</span>
            </h2>
            <p className="text-muted max-w-sm text-sm md:text-base leading-relaxed">
              Stories about my process, observations and reflections.
            </p>
          </div>
          
          <button className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stroke text-xs uppercase tracking-widest hover:border-text-primary transition-all">
            View all posts <span>→</span>
          </button>
        </motion.div>

        {/* Entries */}
        <div className="flex flex-col gap-4">
          {entries.map((entry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-6 p-4 rounded-[40px] sm:rounded-full bg-surface/30 hover:bg-surface border border-stroke transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-stroke">
                <img src={entry.img} alt={entry.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              
              <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-2 pr-4 md:pr-8">
                <h3 className="text-base md:text-xl font-medium text-text-primary">{entry.title}</h3>
                <div className="flex items-center gap-6 text-xs text-muted uppercase tracking-wider">
                  <span>{entry.time} Read</span>
                  <span className="hidden sm:inline">/</span>
                  <span>{entry.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;
