import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Store, ShieldHalf, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "ImpactGram",
      description: "A social impact platform featuring a Civics Point System and a 'Raise Voice' feature — empowering citizens to drive community change.",
      tags: ["Social Impact", "Civic Tech", "Full Stack"],
      icon: <Globe className="w-8 h-8" />,
      color: "from-blue-500/20 to-transparent"
    },
    {
      title: "QalaKart",
      description: "A local creative e-commerce platform connecting artisans and buyers — bringing handcrafted products to the digital market.",
      tags: ["E-Commerce", "Local Artisans", "Marketplace"],
      icon: <Store className="w-8 h-8" />,
      color: "from-purple-500/20 to-transparent"
    },
    {
      title: "AAI — AI Emergency Safety",
      description: "An AI-assisted emergency detection system that auto-alerts responders in real time — potentially life-saving technology.",
      tags: ["AI", "Safety", "Auto-Alert"],
      icon: <ShieldHalf className="w-8 h-8" />,
      color: "from-red-500/20 to-transparent"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-black mb-4">
            My <span className="text-accent-primary">Projects</span>
          </h2>
          <div className="h-1.5 w-24 bg-accent-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative bg-slate-950/50 border border-white/5 p-8 rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-accent-primary mb-8 group-hover:scale-110 group-hover:border-accent-primary/50 transition-all duration-500">
                  {project.icon}
                </div>

                <h3 className="text-2xl font-orbitron font-bold mb-4 text-white group-hover:text-accent-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-sm font-bold text-accent-primary opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  View Details <ArrowUpRight size={16} />
                </motion.button>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
