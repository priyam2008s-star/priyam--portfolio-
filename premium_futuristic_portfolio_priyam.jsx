"use client";

export default function PriyamPortfolio() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-cyan-400/30 scroll-smooth relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(120,119,198,0.25),transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(0,255,255,0.15),transparent_30%),linear-gradient(to_bottom,#050816,#02030a,#000000)]" />

      <div className="fixed inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-purple-500 blur-[160px] rounded-full animate-pulse" />
      </div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-widest uppercase bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            AURORA STUDIO
          </h1>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex items-center justify-center min-h-screen px-6 pt-24">
        <div className="absolute w-[28rem] h-[28rem] rounded-full border border-cyan-400/20 animate-spin [animation-duration:18s]" />
        <div className="absolute w-[20rem] h-[20rem] rounded-full border border-purple-500/20 animate-spin [animation-direction:reverse] [animation-duration:12s]" />

        <div className="max-w-6xl text-center z-10">
          <p className="mb-4 uppercase tracking-[0.4em] text-cyan-300 text-sm">
            Creative Web Designer & Beginner Developer
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-none tracking-tight mb-8">
            Building
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Digital Experiences
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
            A futuristic portfolio crafted for immersive storytelling, cinematic visuals,
            modern interactions, and smooth luxury aesthetics.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <a href="#projects" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(34,211,238,0.35)] font-semibold inline-flex items-center justify-center">
              Explore Projects
            </a>

            <a href="#contact" className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Designing futuristic experiences with creativity and code.
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I’m Priyam — a creative web designer and beginner developer passionate
              about modern interfaces, immersive UI/UX, and premium digital aesthetics.
              I love building visually unforgettable websites with cinematic animations,
              glassmorphism, neon effects, and interactive experiences.
            </p>

            <div className="flex gap-4 flex-wrap">
              <span className="px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg text-sm">
                UI/UX Design
              </span>
              <span className="px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg text-sm">
                Frontend Development
              </span>
              <span className="px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg text-sm">
                Creative Direction
              </span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full" />

            <div className="relative w-[320px] h-[420px] rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-[0_0_60px_rgba(168,85,247,0.25)] hover:rotate-2 transition duration-500">
              <div className="w-full h-full rounded-[1.5rem] bg-gradient-to-br from-cyan-500/20 via-black to-purple-500/20 flex items-center justify-center border border-white/10">
                <div className="text-center">
                  <div className="text-7xl mb-4">🚀</div>
                  <h3 className="text-2xl font-bold">Future Ready</h3>
                  <p className="text-gray-400 mt-2 px-4">
                    Modern interactive experiences built with creativity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm mb-3">
              Featured Work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Premium Digital Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                title: 'Cinematic Portfolio',
                desc: 'Luxury portfolio with futuristic animations and immersive transitions.',
              },
              {
                title: 'AI Landing Page',
                desc: 'Modern AI inspired interface with glowing visuals and 3D depth.',
              },
              {
                title: 'Creative Dashboard',
                desc: 'Glassmorphism admin dashboard with smooth interactive UI.',
              },
            ].map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-7 hover:-translate-y-3 transition-all duration-500 shadow-[0_0_40px_rgba(255,255,255,0.04)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-black font-black text-xl mb-6 shadow-[0_0_25px_rgba(34,211,238,0.5)]">
                    0{index + 1}
                  </div>

                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-8">{project.desc}</p>

                  <button type="button" className="px-5 py-3 rounded-xl border border-white/10 bg-black/30 hover:bg-white/10 transition duration-300 hover:border-cyan-400/40">
                    View Project
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm mb-3">
              Skills
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Tools & Technologies
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind', 'Figma', 'UI Design', 'Creative Coding'].map((skill, i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center hover:scale-105 hover:border-cyan-400/40 transition-all duration-300"
              >
                <div className="text-3xl mb-3">⚡</div>
                <h3 className="font-semibold text-lg">{skill}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      {/* Contact */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-4xl mx-auto text-center rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-12 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
          <p className="uppercase tracking-[0.3em] text-cyan-300 text-sm mb-4">
            Let’s Connect
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to build something futuristic?
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Whether it’s a modern portfolio, creative website, or premium UI concept,
            let’s create an unforgettable digital experience together.
          </p>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 mb-10 text-left">
            <div className="p-5 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl">
              <p className="text-cyan-300 text-sm mb-2">Email</p>
              <a href="mailto:priyam2008s@gmail.com" className="text-white hover:text-cyan-300 transition">
                priyam2008s@gmail.com
              </a>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl">
              <p className="text-cyan-300 text-sm mb-2">Phone</p>
              <a href="tel:+917906039923" className="text-white hover:text-cyan-300 transition">
                +91 7906039923
              </a>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl">
              <p className="text-cyan-300 text-sm mb-2">Location</p>
              <p className="text-white">
                INS Mandovi, Goa, India
              </p>
            </div>
          </div>

          <button type="button" className="px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(168,85,247,0.35)] font-semibold">
            Start a Project
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-center text-gray-500 text-sm">
        © 2026 Priyam — Crafted with futuristic creativity.
      </footer>
    </div>
  );
}
