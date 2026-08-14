import React, { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Tag, Layers } from "lucide-react";
import { animateModalOpen } from "../../animations/portfolioAnimations";

export const ImageViewer = ({
  isOpen,
  selectedImage,
  images = [],
  currentIndex = 0,
  onClose,
  onNext,
  onPrevious,
}) => {
  const modalRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      animateModalOpen(modalRef, contentRef);
    }
  }, [isOpen, selectedImage]);

  // Keyboard navigation & ESC key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onNext, onPrevious]);

  if (!isOpen || !selectedImage) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl transition-all duration-300"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-3 rounded-full bg-slate-900/90 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 focus:outline-none transition-all duration-300 shadow-2xl"
        aria-label="Close Lightbox"
      >
        <X className="w-6 h-6 text-[#ff45ec]" />
      </button>

      {/* Previous button */}
      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-slate-900/90 text-slate-300 hover:text-[#45f3ff] hover:bg-slate-800 border border-slate-700 focus:outline-none transition-all duration-300 shadow-2xl"
          aria-label="Previous Design"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
      )}

      {/* Next button */}
      {images.length > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-slate-900/90 text-slate-300 hover:text-[#45f3ff] hover:bg-slate-800 border border-slate-700 focus:outline-none transition-all duration-300 shadow-2xl"
          aria-label="Next Design"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      )}

      {/* Main Image Modal Card */}
      <div
        ref={contentRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full rounded-3xl bg-slate-900/95 border border-slate-800 shadow-2xl overflow-hidden flex flex-col md:flex-row my-auto max-h-[90vh]"
      >
        {/* Left/Top: Image display */}
        <div className="flex-1 bg-black flex items-center justify-center p-4 min-h-[300px] md:min-h-[500px]">
          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://placehold.co/1200x800/0b0c10/45f3ff?text=${encodeURIComponent(selectedImage.title)}`;
            }}
            className="max-h-[75vh] w-auto max-w-full object-contain rounded-2xl shadow-xl"
          />
        </div>

        {/* Right/Bottom: Meta details */}
        <div className="w-full md:w-80 lg:w-96 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-800 bg-slate-900/90">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#45f3ff]/10 text-[#45f3ff] border border-[#45f3ff]/20 text-xs font-bold uppercase tracking-wider mb-4">
              <Tag className="w-3.5 h-3.5" /> {selectedImage.category}
            </div>

            <h3 className="text-2xl font-extrabold text-white font-serif mb-3 leading-snug">
              {selectedImage.title}
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {selectedImage.description}
            </p>

            {selectedImage.tags && (
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-[#ff45ec]" /> Core Attributes
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedImage.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>
              Item {currentIndex + 1} of {images.length}
            </span>
            <span className="text-[#00ff87] font-semibold">Press ESC to exit</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageViewer;
