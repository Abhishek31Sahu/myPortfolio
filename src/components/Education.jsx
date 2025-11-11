import React from "react";
import { EDUCATION } from "../data";

export default function Education() {
  return (
    <section id="education" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold text-primary">Education</h3>
        <div className="mt-6 glass p-6 rounded-2xl bg-card">
          <h4 className="text-white text-xl font-bold mb-1">
            {EDUCATION.degree} — {EDUCATION.college}
          </h4>
          <p className="text-white text-xl font-bold mb-1">{EDUCATION.cgpa}</p>
          <div className="mt-3 text-gray-300">
            <div>{EDUCATION.xii}</div>
            <div>{EDUCATION.x}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
