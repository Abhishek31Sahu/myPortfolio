import React from "react";
import { SITE } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold text-primary">Get In Touch</h3>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="glass p-6 rounded-2xl">
            <h4 className="font-semibold">Let's build something</h4>
            <p className="text-gray-300 mt-2">
              Open for hackathons, internships, and collaborative projects—happy
              to discuss frontend, backend, and healthcare integrations.
            </p>
            <div className="mt-4">
              <a
                href={"mailto:" + SITE.email}
                className="bg-primary px-4 py-2 rounded-lg"
              >
                Email me
              </a>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="mt-3 text-gray-300">
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.resume} className="hover:text-white">
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
