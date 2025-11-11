import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ p, open }) {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-b from-white/2 to-transparent border border-white/5 rounded-2xl p-6 glass"
    >
      <h4 className="text-white text-xl font-bold mb-1">{p.name}</h4>
      <p className="text-sm text-gray-300 mt-2">{p.tagline}</p>
      <p className="text-gray-400 mt-3">{p.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span
            key={t}
            className="px-3 py-1 text-xs bg-white/3 rounded-full text-gray-200"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        <a
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium px-4 py-2 rounded-lg shadow-md shadow-indigo-600/20 transition-all duration-300"
        >
          View
        </a>
        <button
          onClick={() => open(p)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium px-4 py-2 rounded-lg shadow-md shadow-indigo-600/20 transition-all duration-300"
        >
          Details
        </button>
      </div>
    </motion.div>
  );
}
