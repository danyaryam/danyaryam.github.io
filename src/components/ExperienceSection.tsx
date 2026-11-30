"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Calendar, GraduationCap, Trophy, Users } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ExperienceSection() {
  const { timeline } = PORTFOLIO_DATA;

  const milestoneIcons = [
    <GraduationCap key="grad" className="w-5 h-5 text-plasma" />,
    <Trophy key="trophy" className="w-5 h-5 text-plasma" />,
    <Users key="org" className="w-5 h-5 text-plasma" />,
  ];

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phantom-800/80 border border-moonlit-300/15 text-plasma text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Education & Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Perjalanan & Pengalaman.
          </h2>
          <p className="text-moonlit-400 max-w-xl text-base">
            Fondasi akademik dan pengalaman kepemimpinan yang membentuk karakter kerja kolaboratif, tangguh, dan berorientasi hasil.
          </p>
        </div>
      </div>

      {/* Connected Timeline */}
      <div className="relative border-l border-moonlit-300/20 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
        {timeline.map((item, idx) => (
          <motion.div
            key={item.roleOrInstitute}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="relative group"
          >
            {/* Glowing timeline node */}
            <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-phantom-900 border-2 border-plasma/80 flex items-center justify-center shadow-plasma-sm group-hover:scale-110 group-hover:border-plasma transition-transform">
              <span className="w-2 h-2 rounded-full bg-plasma animate-pulse" />
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-phantom-900/70 border border-moonlit-300/15 hover:border-plasma/35 transition-all duration-300 hover:shadow-card-hover">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-plasma bg-plasma/10 px-3 py-1 rounded-lg border border-plasma/30">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.period}
                </span>
                <span className="text-xs font-mono text-moonlit-500">
                  MILESTONE 0{idx + 1}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-plasma transition-colors">
                {item.roleOrInstitute}
              </h3>

              <p className="text-sm font-semibold text-moonlit-200 mt-1 mb-3">
                {item.organization}
              </p>

              <p className="text-sm text-moonlit-400 leading-relaxed max-w-3xl">
                {item.description}
              </p>

              {item.badges && (
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-moonlit-300/10">
                  {item.badges.map((b) => (
                    <span
                      key={b}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-phantom-800 text-moonlit-300 border border-moonlit-300/10"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
