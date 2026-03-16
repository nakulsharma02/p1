"use client";
import { Github, Linkedin, MessageCircle, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export default function Footer() {
  const router = useRouter();

  const handleSecretClick = useCallback(() => {
    router.push("/admin/login");
  }, [router]);

  return (
    <footer className="relative border-t border-white/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-400 text-sm flex items-center gap-1">
          Made with <Heart size={14} className="text-pink-500 fill-pink-500" /> by Nakul Sharma
        </p>
        <div className="flex gap-5">
          <a href="https://github.com/nakulsharma02" target="_blank" rel="noreferrer"
            className="text-slate-400 hover:text-violet-400 transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/nakul-sharma-782576356" target="_blank" rel="noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="https://discord.com/users/1350863068510556243" target="_blank" rel="noreferrer"
            className="text-slate-400 hover:text-indigo-400 transition-colors">
            <MessageCircle size={18} />
          </a>
        </div>

        {/* Hidden admin login trigger – looks like a version tag, only you know it leads to admin */}
        <button
          onClick={handleSecretClick}
          className="absolute bottom-2 right-3 text-slate-800 hover:text-slate-700 text-xs cursor-default select-none transition-colors"
          aria-hidden="true"
        >
          v1.0
        </button>
      </div>
      <p className="text-center text-slate-600 text-xs mt-4">
        © {new Date().getFullYear()} Nakul Sharma. All rights reserved.
      </p>
    </footer>
  );
}
