"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = "Invalid email format";
    if (!formData.subject.trim()) errs.subject = "Subject is required";
    if (!formData.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-lg bg-dark-card border text-sm text-light-text placeholder-muted-text outline-none transition-all duration-200 ${
      errors[field]
        ? "border-red-500 focus:border-red-500"
        : "border-neon-cyan/20 focus:border-neon-cyan/50"
    }`;

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 bg-dark-surface/50">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <RevealOnScroll>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-light-text mb-4">
            Get in <span className="text-neon-pink">Touch</span>
          </h2>
          <p className="text-muted-text max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s build something great together.
          </p>
          <div className="w-16 h-1 bg-neon-pink mx-auto rounded-full mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="p-8 rounded-xl border border-neon-cyan/20 bg-dark-card text-center">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-xl font-semibold text-neon-cyan mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted-text text-sm">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-lg border border-neon-cyan/30 text-neon-cyan text-sm hover:bg-neon-cyan/10 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-muted-text mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass("name")}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm text-muted-text mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-muted-text mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry"
                    className={inputClass("subject")}
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-muted-text mb-2">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className={`${inputClass("message")} resize-none`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3.5 rounded-lg bg-neon-pink text-white font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,0,170,0.5)] hover:brightness-110"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-neon-cyan/10 bg-dark-card flex items-start gap-4 hover:border-neon-cyan/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan shrink-0 mt-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-light-text mb-1">Email</h4>
                <p className="text-muted-text text-sm">contact@novatech.io</p>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-neon-cyan/10 bg-dark-card flex items-start gap-4 hover:border-neon-cyan/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan shrink-0 mt-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-light-text mb-1">Phone</h4>
                <p className="text-muted-text text-sm">+62 812-3456-7890</p>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-neon-cyan/10 bg-dark-card flex items-start gap-4 hover:border-neon-cyan/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan shrink-0 mt-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-light-text mb-1">Location</h4>
                <p className="text-muted-text text-sm">Jakarta, Indonesia</p>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-neon-cyan/10 bg-dark-card">
              <p className="text-muted-text text-xs leading-relaxed">
                We typically respond within 24 hours. For urgent inquiries, 
                feel free to reach us directly via phone.
              </p>
            </div>
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
