import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "../data";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold text-primary">
          Selected Projects
        </h3>
        <p className="text-gray-400 mt-2">
          A few projects that showcase practical, production-ready work.
        </p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.name} p={p} open={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            <div
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/60"
            />
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              exit={{ y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-w-3xl w-full mx-4 glass p-6 rounded-2xl"
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl font-bold">{selected.name}</div>
                <div className="ml-auto text-xs text-gray-400">
                  {selected.tech.join(" • ")}
                </div>
              </div>
              <p className="mt-4 text-gray-300">{selected.desc}</p>
              <div className="mt-4 flex gap-3">
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-primary px-4 py-2 rounded-lg"
                >
                  Open Project
                </a>
                <button
                  onClick={() => setSelected(null)}
                  className="border px-3 py-2 rounded-lg ml-auto"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
