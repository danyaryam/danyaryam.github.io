"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Code, Database, Cpu, Wrench } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function SkillsSection() {
  const { skillCategories } = PORTFOLIO_DATA;
  const [selectedTab, setSelectedTab] = useState<number | null>(null);

  const categoryIcons = [
    <Code key="fe" className="w-5 h-5 text-plasma" />,
    <Database key="be" className="w-5 h-5 text-plasma" />,
    <Cpu key="ai" className="w-5 h-5 text-plasma" />,
    <Wrench key="tool" className="w-5 h-5 text-plasma" />,
  ];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phantom-800/80 border border-moonlit-300/15 text-plasma text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Skills & Tooling.
          </h2>
          <p className="text-moonlit-400 max-w-xl text-base">
            Kombinasi bahasa pemrograman, framework modern, teknologi basis data, dan library AI yang saya gunakan dalam pengembangan produk.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-plasma">
            <span className="w-2.5 h-2.5 rounded-full bg-plasma shadow-plasma-sm" />
            <span>Primary Focus</span>
          </div>
          <div className="flex items-center gap-2 text-moonlit-400">
            <span className="w-2.5 h-2.5 rounded-full bg-moonlit-400/40" />
            <span>Production Stack</span>
          </div>
        </div>
      </div>

      {/* Grid of categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-6 sm:p-8 rounded-3xl bg-phantom-900/70 border border-moonlit-300/15 hover:border-plasma/35 transition-all duration-300 hover:shadow-card-hover group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-phantom-800 border border-moonlit-300/10 group-hover:border-plasma/30 transition-colors">
                    {categoryIcons[idx]}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-plasma transition-colors">
                      {cat.title}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono text-moonlit-500">
                  {cat.skills.length} TOOLS
                </span>
              </div>

              <p className="text-xs sm:text-sm text-moonlit-400 mb-6">
                {cat.description}
              </p>

              {/* Skills pill list */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                      skill.highlight
                        ? "bg-plasma/10 text-plasma border border-plasma/30 shadow-plasma-sm font-semibold hover:bg-plasma/20"
                        : "bg-phantom-800 text-moonlit-200 border border-moonlit-300/10 hover:border-moonlit-300/30 hover:text-white"
                    }`}
                  >
                    {skill.highlight && (
                      <span className="w-1.5 h-1.5 rounded-full bg-plasma" />
                    )}
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
