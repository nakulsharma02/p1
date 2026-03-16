"use client";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Send, Mail, User, MessageSquare, CheckCircle } from "lucide-react";
import { useState } from "react";

interface FormData { name: string; email: string; message: string; }

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data: FormData) => {
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 5000);
    } catch {
      setError("Failed to send message. Please try again or email me directly.");
    }
  };

  return (
    <section id="contact" className="py-24 section-gradient">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <span className="text-violet-400 font-mono text-sm tracking-widest uppercase">Let's connect</span>
          <h2 className="text-4xl font-bold mt-2 gradient-text">Get In Touch</h2>
          <p className="text-slate-400 mt-4">Have a project in mind or just want to chat? Drop me a message!</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-8 space-y-5">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-sm text-slate-400 mb-2"><User size={14} /> Name</label>
              <input {...register("name", { required: "Name is required" })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 transition-colors"
                placeholder="Your name" />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-sm text-slate-400 mb-2"><Mail size={14} /> Email</label>
              <input {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 transition-colors"
                placeholder="your@email.com" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="flex items-center gap-2 text-sm text-slate-400 mb-2"><MessageSquare size={14} /> Message</label>
              <textarea {...register("message", { required: "Message is required" })} rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                placeholder="What's on your mind?" />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            {success ? (
              <div className="flex items-center gap-2 text-green-400 font-medium justify-center py-3">
                <CheckCircle size={18} /> Message sent successfully!
              </div>
            ) : (
              <button type="submit" disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 bg-violet-600 hover:bg-violet-500 rounded-xl font-medium transition-all glow-hover disabled:opacity-50">
                {isSubmitting ? "Sending..." : <><Send size={16} /> Send Message</>}
              </button>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
