import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 text-center text-gray-400">
      © {new Date().getFullYear()} Abhishek Sahu — Built with React & Tailwind
    </footer>
  );
}
