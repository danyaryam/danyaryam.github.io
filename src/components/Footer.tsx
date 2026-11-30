"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-moonlit-300/10 py-10 px-4 sm:px-6 lg:px-8 mt-auto bg-phantom-950/70">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-moonlit-300">
            Copyright &copy; 2026 <strong className="text-white">Dany Arya Maulana</strong>. All rights reserved.
          </p>
          <p className="text-xs font-mono text-moonlit-500">
            Designed with <span className="text-plasma">60-30-10</span> precision • Phantom Graphite, Moonlit Silver & Plasma Cyan.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-phantom-800 hover:bg-phantom-750 text-moonlit-300 hover:text-white border border-moonlit-300/15 text-xs font-mono transition-all group"
            aria-label="Kembali ke atas"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-plasma group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
