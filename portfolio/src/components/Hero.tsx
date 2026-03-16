"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, ArrowDown, MessageCircle } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  name: string;
  title: string;
  profileImage: string;
  githubUrl: string;
  linkedinUrl: string;
  discordUrl: string;
  resumeUrl: string;
}

export default function Hero({ name, title, profileImage, githubUrl, linkedinUrl, discordUrl, resumeUrl }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(124,58,237,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-violet-400 font-mono text-sm tracking-widest uppercase">Hello, I'm</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold mt-3 leading-tight">
            <span className="gradient-text">{name}</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-lg mt-4 font-mono">
            {title}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-3 mt-8">
            <a href={githubUrl} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm font-medium hover:border-violet-500/50 hover:text-violet-300 transition-all glow-hover">
              <Github size={16} /> GitHub
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm font-medium hover:border-cyan-500/50 hover:text-cyan-300 transition-all glow-hover">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href={discordUrl} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 glass rounded-xl text-sm font-medium hover:border-indigo-500/50 hover:text-indigo-300 transition-all">
              <MessageCircle size={16} /> Discord
            </a>
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-medium transition-all animate-pulse-glow">
                <Download size={16} /> Resume
              </a>
            )}
          </motion.div>
        </div>

        {/* Profile Photo */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center">
          <div className="relative">
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-violet-500/40 animate-spin" style={{ animationDuration: "15s" }} />
            <div className="absolute inset-2 rounded-full border border-cyan-400/20 animate-spin" style={{ animationDuration: "10s", animationDirection: "reverse" }} />

            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-violet-500/50 glow animate-float m-4">
              {profileImage ? (
                <Image src={profileImage} alt={name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
                  <span className="text-7xl font-bold text-white">
                    {name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-violet-400 transition-colors">
        <span className="text-xs font-mono">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
