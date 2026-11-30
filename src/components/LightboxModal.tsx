"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxImageItem {
  url: string;
  caption?: string;
}

interface LightboxModalProps {
  isOpen: boolean;
  src: string;
  alt: string;
  gallery?: LightboxImageItem[];
  initialIndex?: number;
  onClose: () => void;
}

export function LightboxModal({
  isOpen,
  src,
  alt,
  gallery,
  initialIndex = 0,
  onClose,
}: LightboxModalProps) {
  const images: LightboxImageItem[] = gallery && gallery.length > 0
    ? gallery
    : [{ url: src, caption: alt }];

  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    if (gallery && gallery.length > 0) {
      const idx = gallery.findIndex((img) => img.url === src);
      setCurrentIndex(idx >= 0 ? idx : 0);
    } else {
      setCurrentIndex(0);
    }
  }, [src, gallery, isOpen]);

  const activeImage = images[currentIndex] || { url: src, caption: alt };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, images.length]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-phantom-950/92 backdrop-blur-md cursor-zoom-out"
          role="dialog"
          aria-modal="true"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-phantom-800/80 hover:bg-phantom-700 text-moonlit-200 hover:text-white border border-moonlit-300/20 shadow-xl transition-all z-20"
            aria-label="Tutup preview"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[90vh] rounded-3xl overflow-hidden bg-phantom-900 border border-moonlit-300/20 shadow-2xl flex flex-col cursor-default"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-moonlit-300/10 bg-phantom-850">
              <div className="flex items-center gap-3 overflow-hidden pr-4">
                <span className="text-xs font-mono text-plasma font-semibold shrink-0">
                  [{currentIndex + 1}/{images.length}]
                </span>
                <span className="text-xs font-mono text-moonlit-200 truncate font-medium">
                  {activeImage.caption || alt}
                </span>
              </div>
              <a
                href={activeImage.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-moonlit-400 hover:text-white transition-colors shrink-0"
              >
                <span>Buka Gambar Penuh</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Main Image viewer with Nav Arrows */}
            <div className="relative w-full h-[55vh] sm:h-[65vh] p-2 sm:p-4 flex items-center justify-center bg-phantom-950/60 overflow-hidden">
              {/* Prev Button */}
              {images.length > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-phantom-900/85 hover:bg-phantom-800 text-moonlit-200 hover:text-plasma border border-moonlit-300/20 shadow-xl transition-all z-10"
                  aria-label="Gambar sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* Image */}
              <div className="relative w-full h-full">
                <Image
                  key={activeImage.url}
                  src={activeImage.url}
                  alt={activeImage.caption || alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Next Button */}
              {images.length > 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-phantom-900/85 hover:bg-phantom-800 text-moonlit-200 hover:text-plasma border border-moonlit-300/20 shadow-xl transition-all z-10"
                  aria-label="Gambar berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Thumbnail Navigation Strip */}
            {images.length > 1 && (
              <div className="px-4 py-3 bg-phantom-850/90 border-t border-moonlit-300/10 flex items-center gap-2.5 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={img.url + i}
                    onClick={() => setCurrentIndex(i)}
                    className={`relative w-16 h-11 sm:w-20 sm:h-12 rounded-lg overflow-hidden shrink-0 border transition-all ${
                      currentIndex === i
                        ? "border-plasma shadow-plasma-sm scale-105"
                        : "border-moonlit-300/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.caption || `Thumbnail ${i + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
