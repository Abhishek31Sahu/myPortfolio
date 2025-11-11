import React from "react";
import { SKILLS } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold text-primary">Skills & Tools</h3>
        <p className="text-gray-400 mt-2">
          Hands-on experience across the full stack and developer tooling.
        </p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-card glass p-6 rounded-2xl">
            <h4 className="font-semibold text-gray-200">Technical Skills</h4>
            <div className="mt-4 space-y-3">
              {SKILLS.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm text-gray-300">
                    <div>{s.name}</div>
                    <div>{s.level}%</div>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 mt-2">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-6 rounded-2xl bg-card">
            <h4 className="font-semibold text-gray-200">Tools & Platforms</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Git",
                "GitHub",
                "Docker",
                "Postman",
                "Figma",
                "VSCode",
                "Render / Vercel",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
