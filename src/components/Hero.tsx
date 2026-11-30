"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail, Terminal, Sparkles, Layers, Cpu } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { TiltCard } from "./ParallaxWrapper";

export function Hero() {
  const { profile } = PORTFOLIO_DATA;

  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const orbX = useTransform(smoothX, [-300, 300], [-25, 25]);
  const orbY = useTransform(smoothY, [-300, 300], [-25, 25]);
  const cardFloatX = useTransform(smoothX, [-300, 300], [15, -15]);
  const cardFloatY = useTransform(smoothY, [-300, 300], [15, -15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Dynamic Parallax Plasma Glow */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-plasma/10 blur-[130px] pointer-events-none -z-10"
      />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headline & Value Proposition */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          {/* Status Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-phantom-800/90 border border-moonlit-300/15 text-moonlit-200 text-xs font-mono tracking-wide"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-plasma opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-plasma" />
            </span>
            <span>Frontend & AI Engineer</span>
            <span className="text-moonlit-500">•</span>
            <span className="text-moonlit-400">Poliwangi 2023</span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Crafting Precise Web &{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-moonlit-100 via-white to-plasma">
                Intelligent Systems.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-moonlit-200 font-medium pt-1">
              Hi, saya <span className="text-white font-semibold">{profile.name}</span>.
            </p>
          </motion.div>

          {/* Bio Lead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-moonlit-400 leading-relaxed max-w-2xl"
          >
            {profile.lead} Mengembangkan interface cepat berstandar tinggi, arsitektur full-stack kokoh, serta solusi kecerdasan buatan terapan yang berdampak.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-plasma text-phantom-950 font-bold text-sm tracking-wide shadow-plasma-md hover:bg-plasma-hover hover:shadow-plasma-lg transition-all duration-200 group"
            >
              <span>Eksplorasi Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-phantom-800/80 hover:bg-phantom-750 text-moonlit-100 border border-moonlit-300/20 font-medium text-sm transition-all duration-200 hover:border-moonlit-300/40"
            >
              <Mail className="w-4 h-4 text-plasma" />
              <span>Hubungi Saya</span>
            </a>
          </motion.div>

          {/* Quick Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-4 flex flex-wrap items-center gap-6 text-xs text-moonlit-400 font-mono"
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-plasma" />
              <span>Full-Stack Web</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-plasma" />
              <span>Applied AI & ML</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-plasma" />
              <span>Modern Tooling</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Parallax Portrait Frame */}
        <div className="lg:col-span-5 relative flex justify-center">
          <TiltCard className="relative max-w-sm w-full">
            {/* Ambient Backlight Frame */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-plasma/20 via-transparent to-moonlit-300/10 blur-xl -z-10" />

            <div className="relative rounded-3xl overflow-hidden bg-phantom-900 border border-moonlit-300/20 p-3 shadow-2xl">
              {/* Photo */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-phantom-800">
                <Image
                  src={profile.avatar}
                  alt={`Foto ${profile.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                  className="object-cover object-center filter grayscale-[15%] contrast-[1.05] hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-phantom-950/80 via-transparent to-transparent" />
              </div>

              {/* Glass Info Pill */}
              <div className="mt-3 p-3.5 rounded-xl bg-phantom-850/90 border border-moonlit-300/15 backdrop-blur-md flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-moonlit-400">Specialization</p>
                  <p className="text-sm font-semibold text-white">Frontend, Full-stack & AI</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-plasma/10 border border-plasma/30 flex items-center justify-center text-plasma">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Floating Parallax Badge 1 */}
            <motion.div
              style={{ x: cardFloatX, y: cardFloatY }}
              className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-phantom-900/95 border border-moonlit-300/20 shadow-xl backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono font-medium text-moonlit-100">Politeknik Negeri Banyuwangi</span>
            </motion.div>

            {/* Floating Parallax Badge 2 */}
            <motion.div
              style={{ x: cardFloatY, y: cardFloatX }}
              className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-phantom-900/95 border border-plasma/30 shadow-xl backdrop-blur-md"
            >
              <Cpu className="w-3.5 h-3.5 text-plasma" />
              <span className="text-xs font-mono font-medium text-plasma">PsyScreening AI & Dr. Aquatic</span>
            </motion.div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
