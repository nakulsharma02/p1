"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FolderKanban, Settings, PlusCircle, Github, ExternalLink } from "lucide-react";

export default function AdminDashboard() {
  const [projectCount, setProjectCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => setProjectCount(d.length))
      .catch(() => setProjectCount(0));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold gradient-text mb-2">Dashboard</h1>
      <p className="text-slate-500 mb-8">Welcome back, Nakul!</p>

      <div className="grid md:grid-cols-3 gap-5 mb-10">
        <div className="glass rounded-2xl p-6">
          <FolderKanban className="text-violet-400 mb-3" size={24} />
          <p className="text-3xl font-bold text-slate-100">{projectCount ?? "…"}</p>
          <p className="text-slate-500 text-sm">Total Projects</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <Github className="text-cyan-400 mb-3" size={24} />
          <p className="text-slate-300 text-sm mt-1">
            <a href="https://github.com/nakulsharma02" target="_blank" rel="noreferrer"
              className="hover:text-violet-400 transition-colors">github.com/nakulsharma02</a>
          </p>
          <p className="text-slate-500 text-sm">GitHub</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <ExternalLink className="text-pink-400 mb-3" size={24} />
          <a href="/" target="_blank" rel="noreferrer" className="text-slate-300 text-sm hover:text-violet-400">View Live Portfolio →</a>
          <p className="text-slate-500 text-sm">Public Site</p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link href="/admin/projects"
          className="flex items-center gap-2 px-5 py-3 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-medium transition-all">
          <PlusCircle size={16} /> Manage Projects
        </Link>
        <Link href="/admin/settings"
          className="flex items-center gap-2 px-5 py-3 glass hover:border-violet-500/50 rounded-xl text-sm font-medium transition-all">
          <Settings size={16} /> Edit Profile Settings
        </Link>
      </div>
    </div>
  );
}
