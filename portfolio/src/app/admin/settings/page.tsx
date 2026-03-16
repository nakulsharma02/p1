"use client";
import { useEffect, useState, useRef } from "react";
import { Save, Loader2, Upload, Camera, Link } from "lucide-react";
import Image from "next/image";

interface Settings {
  name: string;
  title: string;
  about: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  discordUrl: string;
  twitterUrl: string;
  resumeUrl: string;
  profileImage: string;
  skills: string;
}

const fields: { key: keyof Settings; label: string; placeholder: string; multiline?: boolean }[] = [
  { key: "name", label: "Full Name", placeholder: "Nakul Sharma" },
  { key: "title", label: "Professional Title", placeholder: "API Developer | Aspiring AI Engineer" },
  { key: "about", label: "About Me", placeholder: "Write a short bio...", multiline: true },
  { key: "skills", label: "Skills (comma separated)", placeholder: "Python, FastAPI, SQL, NumPy..." },
  { key: "email", label: "Email", placeholder: "you@email.com" },
  { key: "githubUrl", label: "GitHub URL", placeholder: "https://github.com/..." },
  { key: "linkedinUrl", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/..." },
  { key: "discordUrl", label: "Discord URL", placeholder: "https://discord.com/users/..." },
  { key: "twitterUrl", label: "Twitter/X URL (optional)", placeholder: "https://twitter.com/..." },
  { key: "resumeUrl", label: "Resume URL (or upload and paste link)", placeholder: "https://link-to-resume.pdf" },
];

export default function AdminSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMode, setUploadMode] = useState<"upload" | "url">("upload");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then(setSettings);
  }, []);

  const handleChange = (key: keyof Settings, value: string) => {
    setSettings((prev) => prev ? { ...prev, [key]: value } : prev);
  };

  const save = async () => {
    if (!settings) return;
    setSaving(true);
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const uploadPhoto = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      setSettings((prev) => prev ? { ...prev, profileImage: data.url } : prev);
      // Auto-save after upload
      if (settings) {
        await fetch("/api/settings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...settings, profileImage: data.url }),
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadPhoto(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadPhoto(file);
  };

  if (!settings) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-violet-400" size={28} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Profile Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Edit your public portfolio information</p>
        </div>
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
          {saving ? <><Loader2 size={15} className="animate-spin" /> Saving…</> : saved ? "✓ Saved!" : <><Save size={15} /> Save Changes</>}
        </button>
      </div>

      {/* ── Profile Photo Section ── */}
      <div className="glass rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
          <Camera className="text-violet-400" size={18} /> Profile Photo
        </h2>

        <div className="flex items-start gap-6">
          {/* Preview */}
          <div className="shrink-0">
            {settings.profileImage ? (
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-violet-500/50">
                <Image src={settings.profileImage} alt="Profile" fill className="object-cover" />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center border-2 border-violet-500/50">
                <span className="text-2xl font-bold text-white">NS</span>
              </div>
            )}
          </div>

          {/* Upload/URL toggle */}
          <div className="flex-1">
            <div className="flex gap-2 mb-4">
              <button onClick={() => setUploadMode("upload")}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${uploadMode === "upload" ? "bg-violet-600 text-white" : "glass text-slate-400 hover:text-slate-200"}`}>
                <Upload size={13} /> Upload Photo
              </button>
              <button onClick={() => setUploadMode("url")}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${uploadMode === "url" ? "bg-violet-600 text-white" : "glass text-slate-400 hover:text-slate-200"}`}>
                <Link size={13} /> Paste URL
              </button>
            </div>

            {uploadMode === "upload" ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${dragOver ? "border-violet-400 bg-violet-500/10" : "border-white/10 hover:border-violet-500/50 hover:bg-white/5"}`}>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
                {uploading ? (
                  <div className="flex items-center justify-center gap-2 text-violet-400">
                    <Loader2 size={18} className="animate-spin" /> Uploading…
                  </div>
                ) : (
                  <>
                    <Upload className="mx-auto text-slate-500 mb-2" size={24} />
                    <p className="text-slate-400 text-sm">Drag & drop or <span className="text-violet-400">click to browse</span></p>
                    <p className="text-slate-600 text-xs mt-1">JPEG, PNG, WEBP · Any size</p>
                    <p className="text-slate-600 text-xs mt-1">💡 Download your LinkedIn photo and upload it here. Re-upload whenever it changes!</p>
                  </>
                )}
              </div>
            ) : (
              <div>
                <input value={settings.profileImage}
                  onChange={(e) => handleChange("profileImage", e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                  placeholder="https://example.com/your-photo.jpg" />
                <p className="text-slate-600 text-xs mt-2">💡 To use your LinkedIn photo: go to your LinkedIn profile → right-click your photo → &quot;Open image in new tab&quot; → copy the URL and paste here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Profile Fields ── */}
      <div className="glass rounded-2xl p-8 space-y-5">
        {fields.map(({ key, label, placeholder, multiline }) => (
          <div key={key}>
            <label className="text-sm text-slate-400 mb-2 block">{label}</label>
            {multiline ? (
              <textarea rows={4} value={settings[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 transition-colors resize-none text-sm"
                placeholder={placeholder} />
            ) : (
              <input value={settings[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                placeholder={placeholder} />
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-xl text-sm font-medium transition-all disabled:opacity-50">
          {saving ? <><Loader2 size={15} className="animate-spin" /> Saving…</> : saved ? "✓ Saved!" : <><Save size={15} /> Save Changes</>}
        </button>
      </div>
    </div>
  );
}
