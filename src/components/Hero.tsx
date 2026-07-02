"use client";

import { useEffect, useState } from "react";

const taglines = [
  "Building the Future with Code",
  "AI. Cloud. Cybersecurity.",
  "Where Innovation Meets Execution",
];

export default function Hero() {
  const [tagIndex, setTagIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Fade in on mount
    const t1 = setTimeout(() => setVisible(true), 200);

    // Rotate taglines
    const interval = setInterval(() => {
      setTagIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);

    return () => {
      clearTimeout(t1);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-[#0d0d1a] to-[#1a0a2e]" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 240, 255, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-neon-cyan/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-neon-pink/5 blur-3xl animate-pulse [animation-delay:2s]" />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan text-xs font-medium tracking-wider uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
          Cutting-edge Technology
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <span className="text-light-text">We Are </span>
          <span className="text-neon-cyan drop-shadow-[0_0_12px_rgba(0,240,255,0.5)]">
            Nova
          </span>
          <span className="text-neon-pink drop-shadow-[0_0_12px_rgba(255,0,170,0.5)]">
            Tech
          </span>
        </h1>

        {/* Tagline with fade transition */}
        <div className="relative h-8 mb-10">
          {taglines.map((text, i) => (
            <p
              key={text}
              className={`absolute inset-0 text-lg md:text-xl text-muted-text transition-all duration-700 ${
                i === tagIndex
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2"
              }`}
            >
              {text}
            </p>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-lg bg-neon-pink text-white font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,0,170,0.5)] hover:brightness-110"
          >
            Get in Touch
          </a>
          <a
            href="#services"
            className="px-8 py-3.5 rounded-lg border border-neon-cyan/30 text-neon-cyan font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-neon-cyan/10 hover:border-neon-cyan/60"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
    </section>
  );
}
