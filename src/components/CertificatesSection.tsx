"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Copy, Check, ZoomIn, Sparkles, Filter } from "lucide-react";
import { PORTFOLIO_DATA, Certificate } from "@/data/portfolio";

interface CertificatesSectionProps {
  onOpenLightbox: (src: string, alt: string) => void;
}

export function CertificatesSection({ onOpenLightbox }: CertificatesSectionProps) {
  const { certificates } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = filter === "all"
    ? certificates
    : certificates.filter((c) => c.category === filter);

  const handleCopyCredential = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filterTabs = [
    { key: "all", label: "Semua", count: certificates.length },
    { key: "ai", label: "AI & Deep Learning", count: certificates.filter((c) => c.category === "ai").length },
    { key: "web", label: "Web Development", count: certificates.filter((c) => c.category === "web").length },
    { key: "foundations", label: "Software Foundations", count: certificates.filter((c) => c.category === "foundations").length },
  ];

  return (
    <section id="certificates" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phantom-800/80 border border-moonlit-300/15 text-plasma text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Sertifikasi & Pembelajaran.
          </h2>
          <p className="text-moonlit-400 max-w-xl text-base">
            Bukti kompetensi formal dari Dicoding, Kementerian Kominfo VSGA, dan freeCodeCamp dalam bidang software engineering, deep learning, dan web development.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-phantom-900/90 border border-moonlit-300/15">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 ${
                filter === tab.key
                  ? "bg-plasma text-phantom-950 font-bold shadow-plasma-sm"
                  : "text-moonlit-300 hover:text-white hover:bg-phantom-800"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Certificates Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filtered.map((cert) => (
            <motion.article
              layout
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col justify-between rounded-2xl bg-phantom-900/70 border border-moonlit-300/15 p-5 hover:border-plasma/40 hover:bg-phantom-900/90 transition-all duration-300 hover:shadow-card-hover"
            >
              <div>
                {/* Certificate image preview banner */}
                <div
                  onClick={() => onOpenLightbox(cert.image, cert.title)}
                  className="relative aspect-[16/10] rounded-xl overflow-hidden bg-phantom-800 border border-moonlit-300/10 cursor-zoom-in mb-4 group/img shadow-md"
                >
                  <Image
                    src={cert.image}
                    alt={`Preview sertifikat ${cert.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center filter saturate-[0.95] group-hover/img:scale-105 group-hover/img:saturate-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-phantom-950/60 via-transparent to-transparent opacity-40 group-hover/img:opacity-10 transition-opacity" />
                  
                  {/* Zoom Badge */}
                  <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-phantom-950/80 backdrop-blur-md text-plasma border border-plasma/30 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex items-center justify-between text-xs font-mono text-moonlit-400 mb-2">
                  <span className="text-plasma font-semibold">{cert.issuer}</span>
                  <span>{cert.period}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-plasma transition-colors leading-snug mb-2">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <div className="mb-3">
                    <button
                      onClick={(e) => handleCopyCredential(cert.credentialId!, e)}
                      title="Salin ID Kredensial"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-phantom-800 hover:bg-phantom-750 text-moonlit-300 hover:text-white border border-moonlit-300/15 text-xs font-mono transition-colors"
                    >
                      <span>ID: {cert.credentialId}</span>
                      {copiedId === cert.credentialId ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3 text-moonlit-400 hover:text-plasma" />
                      )}
                    </button>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-moonlit-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Bottom footer bar */}
              <div className="pt-4 mt-4 border-t border-moonlit-300/10 flex items-center justify-between text-xs font-mono text-moonlit-500">
                <span className="uppercase tracking-wider">Verified Cert</span>
                <button
                  onClick={() => onOpenLightbox(cert.image, cert.title)}
                  className="text-plasma hover:underline font-sans font-medium"
                >
                  Lihat Dokumen
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
