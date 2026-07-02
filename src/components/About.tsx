import RevealOnScroll from "@/components/RevealOnScroll";

export default function About() {
  const stats = [
    { value: "50+", label: "Projects Delivered" },
    { value: "30+", label: "Happy Clients" },
    { value: "4.9", label: "Client Rating" },
    { value: "5+", label: "Years Experience" },
  ];

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-6"
    >
      <RevealOnScroll>
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-light-text mb-4">
            About <span className="text-neon-cyan">Us</span>
          </h2>
          <div className="w-16 h-1 bg-neon-cyan mx-auto rounded-full" />
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Text */}
          <div>
            <p className="text-muted-text leading-relaxed mb-6">
              NovaTech is a forward-thinking technology startup dedicated to 
              building innovative digital solutions. We specialize in web and 
              mobile development, cloud infrastructure, artificial intelligence, 
              and cybersecurity — helping businesses transform their ideas into 
              scalable, secure, and impactful products.
            </p>
            <p className="text-muted-text leading-relaxed">
              Founded by a team of passionate engineers, our mission is to 
              bridge the gap between cutting-edge technology and real-world 
              business needs. We believe in clean code, robust architecture, 
              and delivering measurable results.
            </p>
          </div>

          {/* Decorative illustration */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 rounded-2xl border border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/5 to-neon-pink/5 animate-pulse [animation-duration:4s]" />
              <div className="absolute inset-4 rounded-2xl border border-neon-pink/20 bg-gradient-to-br from-neon-pink/5 to-neon-cyan/5 animate-pulse [animation-duration:4s] [animation-delay:1s]" />
              <div className="absolute inset-8 rounded-2xl border border-neon-cyan/30 bg-dark-card flex items-center justify-center">
                <span className="text-4xl font-bold text-neon-cyan drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">
                  NT
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-xl border border-neon-cyan/10 bg-dark-surface text-center hover:border-neon-cyan/30 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-cyan mb-2">
                {stat.value}
              </div>
              <div className="text-muted-text text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="p-8 rounded-xl border border-neon-cyan/10 bg-dark-surface hover:border-neon-cyan/30 transition-all duration-300">
            <h3 className="text-lg font-semibold text-neon-cyan mb-3">
              🚀 Our Mission
            </h3>
            <p className="text-muted-text leading-relaxed text-sm">
              To democratize access to cutting-edge technology by building 
              solutions that are powerful, intuitive, and accessible to 
              businesses of all sizes.
            </p>
          </div>
          <div className="p-8 rounded-xl border border-neon-pink/10 bg-dark-surface hover:border-neon-pink/30 transition-all duration-300">
            <h3 className="text-lg font-semibold text-neon-pink mb-3">
              🔭 Our Vision
            </h3>
            <p className="text-muted-text leading-relaxed text-sm">
              To become the most trusted technology partner for startups and 
              enterprises across Southeast Asia, known for quality, 
              innovation, and impact.
            </p>
          </div>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
}
