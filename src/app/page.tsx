"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MetricsBento } from "@/components/MetricsBento";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LightboxModal, LightboxImageItem } from "@/components/LightboxModal";

export default function Home() {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    src: string;
    alt: string;
    gallery?: LightboxImageItem[];
  }>({
    isOpen: false,
    src: "",
    alt: "",
  });

  const handleOpenLightbox = (
    src: string,
    alt: string,
    gallery?: LightboxImageItem[]
  ) => {
    setLightboxState({
      isOpen: true,
      src,
      alt,
      gallery,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <Hero />
        <MetricsBento />
        <AboutSection />
        <ProjectsSection onOpenLightbox={handleOpenLightbox} />
        <SkillsSection />
        <CertificatesSection onOpenLightbox={handleOpenLightbox} />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Global Image & Certificate Lightbox with Multi-Image Gallery Support */}
      <LightboxModal
        isOpen={lightboxState.isOpen}
        src={lightboxState.src}
        alt={lightboxState.alt}
        gallery={lightboxState.gallery}
        onClose={handleCloseLightbox}
      />
    </>
  );
}
