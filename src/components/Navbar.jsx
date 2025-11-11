import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="fixed w-full z-40 top-4 px-6"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between glass p-2 rounded-2xl">
        <a href="#" className="text-white font-semibold pl-2">
          Abhishek Sahu
        </a>
        <nav className="hidden md:flex gap-6 text-gray-300 text-sm">
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#skills" className="hover:text-white">
            Skills
          </a>
          <a href="#education" className="hover:text-white">
            Education
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </nav>
        <div className="flex gap-3 items-center">
          <a
            href="https://github.com/Abhishek31Sahu"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 text-sm hover:text-white"
          >
            GitHub
          </a>
          <a
            href="/AbhishekResume.pdf"
            className="inline-block px-3 py-1 border border-gray-700 text-sm rounded-lg text-gray-300 hover:bg-gray-800"
          >
            Resume
          </a>
        </div>
      </div>
    </motion.header>
  );
}
