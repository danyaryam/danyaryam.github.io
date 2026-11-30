"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Server, BrainCircuit, Sparkles, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ParallaxScroll } from "./ParallaxWrapper";

export function AboutSection() {
  const { profile } = PORTFOLIO_DATA;

  const coreRoles = [
    {
      title: "Frontend Engineer",
      icon: <Code2 className="w-6 h-6 text-plasma" />,
      desc: "Menyusun UI interaktif, responsif, dan berperforma tinggi dengan React.js, Next.js, Vue, TypeScript, Tailwind CSS, dan modern web patterns.",
      tags: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Responsive"],
    },
    {
      title: "Full-Stack Developer",
      icon: <Server className="w-6 h-6 text-plasma" />,
      desc: "Membangun sistem web production dengan Laravel, PHP, Node.js, Prisma, MySQL, PostgreSQL, dan arsitektur database relasional/NoSQL.",
      tags: ["Laravel", "Node.js", "MySQL", "PostgreSQL", "REST APIs"],
    },
    {
      title: "AI / ML Engineer",
      icon: <BrainCircuit className="w-6 h-6 text-plasma" />,
      desc: "Mengembangkan model machine learning, neural networks, Deep Learning late fusion, dan Natural Language Processing dengan Python, TensorFlow, dan scikit-learn.",
      tags: ["Python", "TensorFlow", "Keras", "Deep Learning", "Late Fusion"],
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <ParallaxScroll offset={20}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Section Heading Left */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phantom-800/80 border border-moonlit-300/15 text-plasma text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineering Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Frontend yang detail,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-moonlit-200 to-plasma">
                AI yang aplikatif.
              </span>
            </h2>

            <p className="text-moonlit-300 leading-relaxed text-base pt-2">
              {profile.bio}
            </p>

            <div className="pt-4 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-plasma shrink-0 mt-0.5" />
                <p className="text-sm text-moonlit-200">
                  <strong className="text-white">Pixel-Perfect UI:</strong> Mengutamakan hierarki visual tajam, ritme tipografi, dan micro-interaction yang smooth.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-plasma shrink-0 mt-0.5" />
                <p className="text-sm text-moonlit-200">
                  <strong className="text-white">Production-Ready Code:</strong> Menulis kode modular, teruji, dan scalable untuk arsitektur backend maupun frontend.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-plasma shrink-0 mt-0.5" />
                <p className="text-sm text-moonlit-200">
                  <strong className="text-white">Real-World AI:</strong> Menerapkan model deep learning bukan sekadar teori, tetapi terintegrasi langsung ke interface pengguna.
                </p>
              </div>
            </div>
          </div>

          {/* Role Cards Right */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            {coreRoles.map((role, idx) => (
              <motion.article
                key={role.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-6 rounded-2xl bg-phantom-900/70 border border-moonlit-300/15 hover:border-plasma/35 transition-all duration-300 hover:shadow-card-hover group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-phantom-800 border border-moonlit-300/10 group-hover:border-plasma/40 group-hover:bg-plasma/10 transition-colors">
                      {role.icon}
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-plasma transition-colors">
                      {role.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-moonlit-500">
                    FOCUS #{idx + 1}
                  </span>
                </div>

                <p className="text-sm text-moonlit-300 leading-relaxed pl-1">
                  {role.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-4 pl-1">
                  {role.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-phantom-800/90 text-moonlit-200 border border-moonlit-300/10 group-hover:border-plasma/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </ParallaxScroll>
    </section>
  );
}
