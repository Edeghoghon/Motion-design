import React from "react";

export default function Home() {
  return (
    <main className="  min-h-screen bg-black text-white px-6 md:px-16 py-16 font-sans">
      {/* HERO */}
      <section className="flex flex-col items-center text-center max-w-5xl mx-auto mb-24">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
          Edeghoghon Obozokhae
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-4">
          Motion Designer — UI Motion & Micro‑interactions
        </p>
        <p className="max-w-2xl text-gray-400 leading-relaxed">
          I design product‑focused motion that improves usability, reinforces
          brand identity, and turns complex ideas into smooth, human‑centered
          experiences.
        </p>
      </section>

      {/* ABOUT */}
      <section className="max-w-4xl mx-auto mb-24">
        <h2 className="text-center text-2xl md:text-3xl font-medium mb-6">
          About
        </h2>
        <p className="text-gray-400 leading-relaxed">
          I work at the intersection of motion, interaction, and storytelling.
          With a background in Computer Science, I collaborate comfortably with
          designers and engineers to create scalable, implementation‑ready
          motion videos.
        </p>
      </section>

      {/* WORK */}
      <section className="max-w-6xl mx-auto mb-24">
        <h2 className="text-2xl md:text-3xl font-medium mb-12">
          Selected Work
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* PROJECT 1 */}
          <div className="group">
            <video
              controls
              className="w-full max-h-96 rounded-2xl border border-white/10 mb-4 bg-black object-cover"
              poster="/poster1.jpeg"
            >
              <source src="/video1.mp4" type="video/mp4" />
            </video>
            <h3 className="text-xl font-medium mb-2">
              Motion Designer Brand Introduction
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A personal brand animation introducing my motion design approach,
              services, and tools. This piece focuses on clarity, pacing, and
              visual hierarchy,using motion to communicate identity,
              capabilities, and value in a concise, engaging way. Designed to
              feel polished, intentional, and human, while reinforcing brand
              presence through cohesive typography and transitions.
            </p>
          </div>

          {/* PROJECT 2 */}
          <div className="group">
            <video
              controls
              className="w-full max-h-96 rounded-2xl border border-white/10 mb-4 bg-black object-cover"
              poster="/poster2.jpeg"
            >
              <source src="/video2.mp4" type="video/mp4" />
            </video>
            <h3 className="text-xl font-medium mb-2">
              Fintech Brand Launch Motion Concept
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A launch-focused brand animation created for a fintech product,
              using motion to build trust and anticipation. This piece
              translates abstract financial concepts into clear, intuitive
              visuals through smooth transitions, controlled easing, and
              purposeful rhythm. The motion is designed to feel reliable,
              modern, and emotionally engaging—supporting brand credibility
              while remaining performance-conscious and scalable.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-5xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between text-gray-500 text-sm">
        <span>© {new Date().getFullYear()} Edeghoghon Obozokhae</span>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a
            href="mailto:edeghoghoghonjoy@gmail.com"
            className="hover:text-white transition"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/ede123/"
            className="hover:text-white transition"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </main>
  );
}
