import React from "react";
import { motion } from "framer-motion";
import { SITE } from "../data";

export default function Hero() {
  return (
    <section className="pt-28 pb-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-primary">Abhishek Sahu</span>
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl">
            Aspiring Software Development Engineer and Full-Stack Developer. I
            build production-ready MERN applications, APIs, and practical tools
            for real-world problems — with an emphasis on performance and
            maintainability.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href={"mailto:" + SITE.email}
              className="inline-flex items-center gap-2 bg-primary px-4 py-2 rounded-lg shadow hover:opacity-95"
            >
              Email Me
            </a>
            <a
              href="/AbhishekResume.pdf"
              download="Abhishek_Sahu_Resume.pdf"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium px-4 py-2 rounded-lg shadow-md shadow-green-600/20 transition-all duration-300"
            >
              Download Resume
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                />
              </svg>
            </a>
          </div>

          <div className="mt-6 text-gray-400">
            <div>📧 {SITE.email}</div>
            <div>📞 {SITE.phone}</div>
            <div className="mt-2 flex gap-3 text-sm">
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-96 glass p-6 rounded-2xl glow"
        >
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold">
              AS
            </div>
            <div>
              <div className="text-lg font-semibold">Abhishek Sahu</div>
              <div className="text-sm text-gray-300">
                Full-Stack Developer • MERN
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm text-gray-400">Top Skills</h4>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1 bg-white/5 rounded-full text-sm">
                React
              </span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-sm">
                Node.js
              </span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-sm">
                MongoDB
              </span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-sm">
                Tailwind
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
