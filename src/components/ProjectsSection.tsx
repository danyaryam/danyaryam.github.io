"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers, ZoomIn, Sparkles, Terminal, ChevronRight, Images } from "lucide-react";
import { PORTFOLIO_DATA, Project, ProjectImage } from "@/data/portfolio";
import { ParallaxScroll } from "./ParallaxWrapper";

interface ProjectsSectionProps {
  onOpenLightbox: (src: string, alt: string, gallery?: ProjectImage[]) => void;
}

export function ProjectsSection({ onOpenLightbox }: ProjectsSectionProps) {
  const { projects } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<string>("all");
  
  // Track active image per project
  const [activeImageMap, setActiveImageMap] = useState<Record<string, number>>({});

  const filterTabs = [
    { key: "all", label: "Semua", count: projects.length },
    { key: "web", label: "Web & Full-Stack", count: projects.filter((p) => p.category === "web").length },
    { key: "system", label: "Logistics & Enterprise", count: projects.filter((p) => p.category === "system").length },
    { key: "ai", label: "AI & Machine Learning", count: projects.filter((p) => p.category === "ai").length },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter((p) => p.category === filter);

  const handleSelectImage = (projectId: string, index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageMap((prev) => ({ ...prev, [projectId]: index }));
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <ParallaxScroll offset={15}>
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-phantom-800/80 border border-moonlit-300/15 text-plasma text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Featured Projects.
            </h2>
            <p className="text-moonlit-400 max-w-xl text-base">
              Koleksi karya pilihan yang menggabungkan rekayasa sistem enterprise, arsitektur full-stack production, kecerdasan buatan, dan multi-fitur antarmuka yang nyata.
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

        {/* Project Cards Stack */}
        <motion.div layout className="space-y-12">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => {
              const gallery = project.gallery && project.gallery.length > 0
                ? project.gallery
                : [{ url: project.image, caption: project.title }];
              const activeIndex = activeImageMap[project.id] ?? 0;
              const currentImage = gallery[activeIndex] || gallery[0];

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative rounded-3xl bg-phantom-900/80 border border-moonlit-300/15 overflow-hidden hover:border-plasma/40 transition-all duration-400 hover:shadow-card-hover"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10">
                    {/* Left/Content info */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-plasma px-2.5 py-1 rounded-lg bg-plasma/10 border border-plasma/30">
                          PROJECT 0{idx + 1}
                        </span>
                        <span className="text-xs font-mono text-moonlit-400 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-plasma" />
                          {project.role}
                        </span>
                        {gallery.length > 1 && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-moonlit-400 bg-phantom-800 px-2 py-0.5 rounded-full border border-moonlit-300/10">
                            <Images className="w-3 h-3 text-plasma" />
                            <span>{gallery.length} Screens</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-plasma transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm font-medium text-moonlit-300 mt-1">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-moonlit-400 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech stack chips */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-3 py-1 rounded-lg bg-phantom-800 text-moonlit-200 border border-moonlit-300/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-plasma/10 hover:bg-plasma text-plasma hover:text-phantom-950 font-semibold text-xs tracking-wider uppercase border border-plasma/40 shadow-sm transition-all duration-200 group/link"
                          >
                            <span>Kunjungi Live</span>
                            <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        )}

                        <button
                          onClick={() => onOpenLightbox(currentImage.url, currentImage.caption, gallery)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-phantom-800 hover:bg-phantom-750 text-moonlit-300 hover:text-white border border-moonlit-300/15 text-xs font-mono transition-colors"
                        >
                          <ZoomIn className="w-3.5 h-3.5 text-plasma" />
                          <span>Perbesar ({activeIndex + 1}/{gallery.length})</span>
                        </button>
                      </div>
                    </div>

                    {/* Right/Media preview */}
                    <div className="lg:col-span-6 flex flex-col gap-3">
                      {/* Main Active Preview */}
                      <div
                        onClick={() => onOpenLightbox(currentImage.url, currentImage.caption, gallery)}
                        className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-phantom-800 border border-moonlit-300/15 cursor-zoom-in group/img shadow-2xl"
                      >
                        <Image
                          key={currentImage.url}
                          src={currentImage.url}
                          alt={currentImage.caption}
                          fill
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-105"
                        />
                        
                        {/* Dark gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-phantom-950/75 via-transparent to-transparent opacity-60 group-hover/img:opacity-20 transition-opacity" />

                        {/* Caption overlay banner */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-phantom-950/80 backdrop-blur-md border border-moonlit-300/15 text-xs font-mono">
                          <span className="text-moonlit-200 truncate pr-2">
                            {currentImage.caption}
                          </span>
                          <span className="text-plasma shrink-0 flex items-center gap-1 font-semibold">
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Preview</span>
                          </span>
                        </div>
                      </div>

                      {/* Multi-Thumbnail Selector Strip (when > 1 image) */}
                      {gallery.length > 1 && (
                        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-1">
                          {gallery.map((img, i) => (
                            <button
                              key={img.url + i}
                              onClick={(e) => handleSelectImage(project.id, i, e)}
                              className={`relative w-20 h-13 sm:w-24 sm:h-14 rounded-xl overflow-hidden shrink-0 border transition-all ${
                                activeIndex === i
                                  ? "border-plasma shadow-plasma-sm scale-105"
                                  : "border-moonlit-300/15 opacity-60 hover:opacity-100 hover:border-moonlit-300/40"
                              }`}
                              title={img.caption}
                            >
                              <Image
                                src={img.url}
                                alt={img.caption}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </ParallaxScroll>
    </section>
  );
}
