import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white flex flex-col items-center justify-center py-20 px-6">
      
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Get In Touch
      </motion.h2>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          className="flex flex-col justify-center space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-2xl text-teal-400" />
            <span className="text-gray-300">namuna@example.com</span>
          </div>
          <div className="flex items-center gap-4">
            <FaPhone className="text-2xl text-orange-400" />
            <span className="text-gray-300">+977 98XXXXXXXX</span>
          </div>
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-2xl text-pink-400" />
            <span className="text-gray-300">Kathmandu, Nepal</span>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="flex flex-col gap-6 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-lg"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-orange-500 rounded-full text-white font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  );
}
