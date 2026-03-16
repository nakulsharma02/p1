"use client";
import { useEffect, useState } from "react";
import { Trash2, Pencil, PlusCircle, X, Github, ExternalLink, Tag } from "lucide-react";

interface Project {
  id?: number;
  title: string;
  description: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  tags: string;
}

const empty: Project = { title: "", description: "", imageUrl: "", liveUrl: "", githubUrl: "", tags: "" };

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () =>
    fetch("/api/projects").then((r) => r.json()).then(setProjects);

  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing({ ...empty }); setShowForm(true); };
  const openEdit = (p: Project) => { setEditing(p); setShowForm(true); };
  const close = () => { setShowForm(false); setEditing(null); };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    const method = editing.id ? "PUT" : "POST";
    await fetch("/api/projects", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    setSaving(false);
    close();
    load();
  };

  const del = async (id: number) => {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Projects</h1>
          <p className="text-slate-500 text-sm mt-1">Add, edit, or remove your portfolio projects</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-medium transition-all">
          <PlusCircle size={16} /> Add Project
        </button>
      </div>

      {/* Project list */}
      {projects.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-slate-500">No projects yet. Click "Add Project" to create one!</div>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => (
            <div key={p.id} className="glass rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-200">{p.title}</h3>
                <p className="text-slate-400 text-sm mt-1 line-clamp-2">{p.description}</p>
                <div className="flex gap-4 mt-2">
                  {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-slate-500 hover:text-violet-400"><Github size={12} /> GitHub</a>}
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-slate-500 hover:text-cyan-400"><ExternalLink size={12} /> Live</a>}
                  {p.tags && <span className="flex items-center gap-1 text-xs text-slate-600"><Tag size={12} /> {p.tags}</span>}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(p)} className="p-2 glass rounded-lg text-slate-400 hover:text-violet-300 transition-colors"><Pencil size={15} /></button>
                <button onClick={() => del(p.id!)} className="p-2 glass rounded-lg text-slate-400 hover:text-red-400 transition-colors"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && editing && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass rounded-2xl p-8 w-full max-w-lg relative">
            <button onClick={close} className="absolute top-4 right-4 text-slate-500 hover:text-slate-200"><X size={18} /></button>
            <h2 className="text-xl font-bold gradient-text mb-6">{editing.id ? "Edit Project" : "Add Project"}</h2>

            <div className="space-y-4">
              {[
                { key: "title", label: "Title *", placeholder: "Project name" },
                { key: "description", label: "Description *", placeholder: "Brief description", multiline: true },
                { key: "imageUrl", label: "Image URL", placeholder: "https://..." },
                { key: "githubUrl", label: "GitHub URL", placeholder: "https://github.com/..." },
                { key: "liveUrl", label: "Live URL", placeholder: "https://..." },
                { key: "tags", label: "Tags (comma separated)", placeholder: "Python, FastAPI, ML" },
              ].map(({ key, label, placeholder, multiline }) => (
                <div key={key}>
                  <label className="text-sm text-slate-400 mb-1 block">{label}</label>
                  {multiline ? (
                    <textarea rows={3} value={(editing as unknown as Record<string, string>)[key]}
                      onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-violet-500 resize-none text-sm"
                      placeholder={placeholder} />
                  ) : (
                    <input value={(editing as unknown as Record<string, string>)[key]}
                      onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-slate-200 focus:outline-none focus:border-violet-500 text-sm"
                      placeholder={placeholder} />
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={close} className="flex-1 py-2.5 glass rounded-xl text-sm text-slate-400 hover:text-slate-200 transition-all">Cancel</button>
              <button onClick={save} disabled={saving}
                className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
                {saving ? "Saving..." : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
