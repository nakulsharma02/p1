"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink, Tag } from "lucide-react";
import Image from "next/image";

interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  tags?: string | null;
}

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="py-24 section-gradient">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <span className="text-violet-400 font-mono text-sm tracking-widest uppercase">What I've built</span>
          <h2 className="text-4xl font-bold mt-2 gradient-text">Projects</h2>
        </motion.div>

        {projects.length === 0 ? (
          <div className="text-center text-slate-500 py-20 glass rounded-2xl">
            <p className="text-lg">Projects coming soon...</p>
            <p className="text-sm mt-2">Login to admin panel to add projects!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass rounded-2xl overflow-hidden group glow-hover">
                {/* Image */}
                <div className="h-44 bg-gradient-to-br from-violet-900/40 to-cyan-900/30 relative overflow-hidden">
                  {project.imageUrl ? (
                    <Image src={project.imageUrl} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-5xl font-bold text-white/10">{project.title[0]}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-100 group-hover:text-violet-300 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm mt-2 line-clamp-3">{project.description}</p>

                  {project.tags && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.split(",").map((tag) => (
                        <span key={tag} className="flex items-center gap-1 text-xs px-2 py-1 bg-violet-900/30 text-violet-300 rounded-full">
                          <Tag size={10} /> {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-3 mt-4">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-xs text-slate-400 hover:text-violet-300 transition-colors">
                        <Github size={14} /> Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-300 transition-colors">
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
