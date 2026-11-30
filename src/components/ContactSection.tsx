"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight, Github, Linkedin, Instagram, Sparkles, Send } from "lucide-react";
import confetti from "canvas-confetti";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ContactSection() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(profile.email);
    setCopied(true);

    // Fire delightful cyber confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#00E1FF", "#C7CBD1", "#FFFFFF"],
      });
    } catch (err) {
      // ignore
    }

    setTimeout(() => setCopied(false), 2500);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: profile.socials.linkedin,
      handle: "dany-arya-maulana",
      icon: <Linkedin className="w-5 h-5" />,
      color: "hover:text-[#0A66C2]",
    },
    {
      name: "GitHub",
      href: profile.socials.github,
      handle: "danyaryam",
      icon: <Github className="w-5 h-5" />,
      color: "hover:text-white",
    },
    {
      name: "Instagram",
      href: profile.socials.instagram,
      handle: "@danyarya.m",
      icon: <Instagram className="w-5 h-5" />,
      color: "hover:text-[#E4405F]",
    },
  ];

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <div className="relative rounded-3xl bg-gradient-to-b from-phantom-900 to-phantom-950 border border-moonlit-300/20 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
        {/* Ambient Plasma Glow in background */}
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-plasma/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Pitch & Value */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phantom-800/80 border border-moonlit-300/15 text-plasma text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Initiate Connection</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Tertarik Memulai{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-moonlit-100 via-white to-plasma">
                Kolaborasi?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-moonlit-300 leading-relaxed max-w-xl">
              Saya selalu terbuka untuk berdiskusi tentang peluang karir Frontend / Full-stack / AI Engineer, proyek freelance, atau eksplorasi teknologi baru. Mari bicarakan ide Anda!
            </p>

            {/* Email quick copy + direct mail */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-plasma text-phantom-950 font-bold text-sm tracking-wide shadow-plasma-md hover:bg-plasma-hover hover:shadow-plasma-lg transition-all duration-200"
              >
                {copied ? <Check className="w-4 h-4 text-phantom-950" /> : <Copy className="w-4 h-4 text-phantom-950" />}
                <span>{copied ? "Email Tersalin!" : "Salin Email"}</span>
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-phantom-800 hover:bg-phantom-750 text-moonlit-100 border border-moonlit-300/20 font-medium text-sm transition-all duration-200 hover:border-moonlit-300/40"
              >
                <Mail className="w-4 h-4 text-plasma" />
                <span>{profile.email}</span>
                <ArrowUpRight className="w-4 h-4 ml-1 text-moonlit-400" />
              </a>
            </div>
          </div>

          {/* Right: Social Bento Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-phantom-850/80 border border-moonlit-300/15 hover:border-plasma/40 hover:bg-phantom-800 transition-all duration-300"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-2.5 rounded-xl bg-phantom-800 border border-moonlit-300/10 text-moonlit-200 group-hover:text-plasma transition-colors ${item.color}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-plasma transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs font-mono text-moonlit-400">
                      {item.handle}
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-lg text-moonlit-400 group-hover:text-plasma group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
