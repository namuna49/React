import React from "react";
import { FaBookOpen, FaGlobeAmericas, FaCode, FaUsers, FaLeaf, FaLightbulb } from "react-icons/fa";

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white py-24 px-6 flex flex-col items-center">

      {/* ====== My Story Section ====== */}
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center mb-32">

        {/* Left Text */}
        <div className="flex flex-col space-y-6 md:order-2">
          {/* Advanced Header */}
          <h1 className="text-6xl md:text-7xl font-extrabold text-center md:text-left leading-tight
                         bg-gradient-to-r from-pink-400 via-fuchsia-500 to-orange-400
                         bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,192,203,0.6)]
                         animate-gradient-x hover:animate-gradient-x-slow transition-all duration-500">
            Namuna Acharya
          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed">
            I am a self-driven and compassionate individual, always seeking growth through curiosity, creativity, and balance. I value deep connections, empathy, and helping others flourish in their journeys.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            Life, for me, is both a canvas and a conversation. Through thoughtful design, meaningful storytelling, and purposeful action, I strive to create experiences that leave a lasting impact built on authenticity and heart.
          </p>

          <a
            href="#passions"
            className="inline-block mt-6 px-6 py-3 rounded-full text-lg font-semibold 
                       bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-500
                       shadow-lg hover:shadow-fuchsia-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Discover My Passions
          </a>
        </div>

        {/* Right Circular Image */}
        <div className="flex justify-center md:order-1">
          <div className="relative rounded-full w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-fuchsia-500 to-orange-500 rounded-full blur-3xl opacity-40 animate-pulse"></div>
            <img
              src="/images/namuna.jpg"
              alt="Namuna Acharya"
              className="relative rounded-full w-64 h-64 md:w-72 md:h-72 object-cover border-4 border-white/20 shadow-2xl transform hover:scale-105 transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* ====== Passions Section ====== */}
      <div id="passions" className="w-full max-w-7xl">
        {/* Fixed Header */}
       <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-14
               bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-400
               bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(0,255,255,0.7)]">
  My Passions
</h2>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { icon: <FaCode className="text-4xl" />, title: "Creative Coding", desc: "Building digital experiences where design meets logic excites me the most." },
            { icon: <FaBookOpen className="text-4xl" />, title: "Reading & Ideas", desc: "Books and ideas inspire me to imagine beyond boundaries and spark curiosity." },
            { icon: <FaGlobeAmericas className="text-4xl" />, title: "Travel & Culture", desc: "Exploring new places and cultures broadens my perspective on life." },
            { icon: <FaUsers className="text-4xl" />, title: "Empowering Others", desc: "Helping others grow and flourish gives me purpose and fulfillment." },
            { icon: <FaLeaf className="text-4xl" />, title: "Sustainability", desc: "Caring for nature and promoting eco-friendly living is close to my heart." },
            { icon: <FaLightbulb className="text-4xl" />, title: "Personal Growth", desc: "I believe in continuous learning and becoming a better version of myself every day." }
          ].map((passion, index) => (
            <div key={index} className="relative group bg-gradient-to-br from-gray-800 via-gray-900 to-black
                                        p-8 rounded-3xl border border-white/10 shadow-xl
                                        hover:shadow-cyan-500/30 transform hover:scale-105 transition-all duration-500">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-fuchsia-600/20 via-purple-500/20 to-cyan-400/20
                              opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 text-white shadow-lg mb-6">
                  {passion.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{passion.title}</h3>
                <p className="text-gray-300">{passion.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
