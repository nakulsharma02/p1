"use client";
import { motion } from "framer-motion";
import { Code2, Brain, Database } from "lucide-react";

interface AboutProps {
  about: string;
  skills: string;
}

const categoryIcons = [
  { icon: Code2, label: "Backend Dev", color: "text-violet-400" },
  { icon: Brain, label: "AI / ML", color: "text-cyan-400" },
  { icon: Database, label: "Data Science", color: "text-pink-400" },
];

export default function About({ about, skills }: AboutProps) {
  const skillList = skills.split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <section id="about" className="py-24 section-gradient">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <span className="text-violet-400 font-mono text-sm tracking-widest uppercase">Get to know</span>
          <h2 className="text-4xl font-bold mt-2 gradient-text">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="glass rounded-2xl p-8">
              <p className="text-slate-300 leading-relaxed text-lg">{about}</p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {categoryIcons.map(({ icon: Icon, label, color }) => (
                  <div key={label} className="glass rounded-xl p-4 text-center hover:scale-105 transition-transform">
                    <Icon className={`mx-auto mb-2 ${color}`} size={24} />
                    <p className="text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 className="text-xl font-semibold text-slate-200 mb-6">Tech Stack</h3>
            <div className="flex flex-wrap gap-3">
              {skillList.map((skill, i) => (
                <motion.span key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-2 glass rounded-full text-sm text-slate-300 hover:text-violet-300 hover:border-violet-500/50 transition-all cursor-default">
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="mt-8 glass rounded-2xl p-6">
              <h4 className="text-slate-300 font-medium mb-3">🎓 Education</h4>
              <p className="text-slate-400 text-sm">B.Tech CSE (AI) – 3rd Year</p>
              <p className="text-violet-400 text-sm mt-1">ABESIT, AKTU</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
