"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Web Development",
    desc: "Modern, performant web applications built with Next.js, React, and scalable backend architectures.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    title: "Mobile Apps",
    desc: "Cross-platform mobile applications with React Native and Flutter that deliver native-quality experiences.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
    title: "Cloud Infrastructure",
    desc: "Scalable cloud solutions on AWS, GCP, and Azure with DevOps pipelines and container orchestration.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 0 1 4 4c0 2-2 3-2 5h-4c0-2-2-3-2-5a4 4 0 0 1 4-4z" />
        <line x1="12" y1="11" x2="12" y2="14" />
        <path d="M8 16h8a2 2 0 0 1 2 2v4H6v-4a2 2 0 0 1 2-2z" />
      </svg>
    ),
    title: "AI & Machine Learning",
    desc: "Intelligent automation, predictive models, and LLM-powered solutions tailored to your business needs.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Cybersecurity",
    desc: "Comprehensive security assessments, penetration testing, and robust defense strategies for your infrastructure.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    title: "UI/UX Design",
    desc: "User-centered design that combines aesthetics with usability, creating interfaces your customers will love.",
  },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 md:py-32 px-6 bg-dark-surface/50">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <RevealOnScroll>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-light-text mb-4">
            Our <span className="text-neon-pink">Services</span>
          </h2>
          <p className="text-muted-text max-w-2xl mx-auto">
            End-to-end technology solutions crafted with precision and passion.
          </p>
          <div className="w-16 h-1 bg-neon-pink mx-auto rounded-full mt-4" />
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className="group p-8 rounded-xl border border-neon-cyan/10 bg-dark-card transition-all duration-300 cursor-default"
              style={{
                transform:
                  hovered === i
                    ? "translateY(-6px)"
                    : "translateY(0px)",
                boxShadow:
                  hovered === i
                    ? "0 8px 32px rgba(0, 240, 255, 0.15)"
                    : "none",
                borderColor:
                  hovered === i ? "rgba(0, 240, 255, 0.4)" : undefined,
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan mb-5 group-hover:bg-neon-cyan/20 transition-colors">
                {svc.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-light-text mb-3">
                {svc.title}
              </h3>

              {/* Description */}
              <p className="text-muted-text text-sm leading-relaxed">
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </RevealOnScroll>
      </div>
    </section>
  );
}
