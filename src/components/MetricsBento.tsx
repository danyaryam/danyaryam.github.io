"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Rocket, Award, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function MetricsBento() {
  const { metrics } = PORTFOLIO_DATA;

  const icons = [
    <Layers key="1" className="w-5 h-5 text-plasma" />,
    <Rocket key="2" className="w-5 h-5 text-plasma" />,
    <Award key="3" className="w-5 h-5 text-plasma" />,
    <GraduationCap key="4" className="w-5 h-5 text-plasma" />,
  ];

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative p-5 sm:p-6 rounded-2xl bg-phantom-900/60 border border-moonlit-300/15 hover:border-plasma/40 hover:bg-phantom-900/90 transition-all duration-300 hover:shadow-card-hover"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="p-2 rounded-xl bg-phantom-800/80 border border-moonlit-300/10 group-hover:border-plasma/30 transition-colors">
                {icons[idx]}
              </span>
              <span className="text-xs font-mono text-moonlit-500">0{idx + 1}</span>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-plasma transition-colors font-mono">
              {metric.value}
            </div>

            <h3 className="mt-2 text-sm sm:text-base font-semibold text-moonlit-200">
              {metric.label}
            </h3>

            <p className="mt-1 text-xs text-moonlit-400 font-mono line-clamp-1">
              {metric.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
