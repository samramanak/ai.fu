"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Play } from "lucide-react";

export default function AIFuture() {
  const [active, setActive] = useState("home");

  const sections = {
    home: (
      <div className="text-center text-white space-y-4">
        <h1 className="text-5xl font-bold text-cyan-400 drop-shadow-lg">Welcome to the Future of AI</h1>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto">
          Artificial Intelligence is transforming the world — from healthcare to education, transportation to art.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-cyan-500 px-6 py-2 rounded-full text-white font-semibold hover:bg-cyan-600 transition"
        >
          Explore Now
        </motion.button>
      </div>
    ),
    about: (
      <div className="text-center text-white space-y-4">
        <h2 className="text-4xl font-bold text-cyan-300">About AI Future</h2>
        <p className="max-w-2xl mx-auto text-gray-200">
          AI Future is a digital hub showcasing innovations that shape tomorrow’s technology — robotics, machine learning,
          and neural networks redefining possibilities.
        </p>
        <motion.img
          whileHover={{ scale: 1.05 }}
          src="/ai.jpg"
          alt="AI Robot"
          className="mx-auto rounded-2xl shadow-2xl w-96"
        />
      </div>
    ),
    contact: (
      <div className="text-center text-white space-y-4">
        <h2 className="text-4xl font-bold text-cyan-300">Contact Us</h2>
        <p>Have an idea or want to collaborate? Let’s build the future together.</p>
        <div className="flex flex-col items-center space-y-2">
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-2 rounded-lg bg-gray-800 border border-cyan-400 text-white w-80"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-2 rounded-lg bg-gray-800 border border-cyan-400 text-white w-80"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-cyan-500 px-6 py-2 rounded-full text-white font-semibold hover:bg-cyan-600 transition"
          >
            Send Message
          </motion.button>
        </div>
      </div>
    ),
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden">
      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src="/a.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>

      {/* 🔹 Navigation */}
      <nav className="relative z-10 flex space-x-6 text-lg font-semibold mt-6">
        {["home", "about", "contact"].map((item) => (
          <motion.button
            key={item}
            onClick={() => setActive(item)}
            whileHover={{ scale: 1.1 }}
            className={`capitalize ${
              active === item ? "text-cyan-400" : "text-gray-300"
            }`}
          >
            {item}
          </motion.button>
        ))}
      </nav>

      {/* 🔹 Main Content */}
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mt-10 px-6"
      >
        {[active]}
      </motion.div>

      {/* 🔹 Footer */}
      <footer className="absolute bottom-4 text-gray-400 text-sm">
        © 2025 AI Future | Designed by <span className="text-cyan-400">Samra</span>
      </footer>
    </div>
  );
}
