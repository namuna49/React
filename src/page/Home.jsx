import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans relative overflow-hidden">
    
      {/* Background Blurs */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-fuchsia-700 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-orange-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>

      <main className="z-10 relative flex flex-col items-center justify-center text-center px-6 mt-28">
        {/* Name Header */}
        <motion.h1
          className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-400 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent tracking-tight leading-tight drop-shadow-lg"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Namuna Acharya
        </motion.h1>

        {/* Subtitle with line */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="h-[2px] w-16 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full"></span>
          <span className="text-lg md:text-xl text-gray-300 font-medium tracking-wide">
            Frontend Developer
          </span>
          <span className="h-[2px] w-16 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full"></span>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-lg md:text-xl text-gray-300 max-w-3xl mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          I build sleek, interactive, and modern web experiences. With creativity, precision, and attention to detail, I turn designs into fully functional frontends.
        </motion.p>

        {/* Image */}
        <motion.div
          className="mt-16 mx-auto w-[400px] h-[320px] relative rounded-[2rem] overflow-hidden z-10 shadow-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <img
            src="/images/namuna.jpg"
            alt="Namuna Acharya"
            className="w-full h-full object-contain rounded-[2rem]"
          />
          <div className="absolute inset-0 border-8 border-white/30 rounded-[2rem] shadow-2xl blur-md"></div>
        </motion.div>
      </main>

      {/* What I Bring Section */}
      <section className="z-10 relative mt-28 mb-24 max-w-5xl w-full mx-auto text-center px-6">
        <h2 className="text-4xl font-semibold text-white tracking-tight">
          What I Bring
        </h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6 text-left">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h3 className="text-xl font-medium text-fuchsia-400">Aesthetic UIs</h3>
            <p className="text-sm text-gray-300 mt-2">
              Designs that look good, feel better. Everything sleek, nothing clunky.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h3 className="text-xl font-medium text-orange-300">Clean Code</h3>
            <p className="text-sm text-gray-300 mt-2">
              React, Tailwind, logic tight like eyeliner. Sharp, readable, scalable.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h3 className="text-xl font-medium text-emerald-300">Creative Energy</h3>
            <p className="text-sm text-gray-300 mt-2">
              Web feels? I got you. From structure to sparkle — vibes unmatched.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-5 flex-wrap">
          <Link
            to="/about"
            className="px-6 py-2 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-all"
          >
            Know Me
          </Link>
          <Link
            to="/contact"
            className="px-6 py-2 border border-white text-white rounded-full font-medium hover:bg-white hover:text-black transition-all"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
