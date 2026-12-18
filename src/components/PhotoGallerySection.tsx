import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';

const GALLERY_FILES = [
  'LETAKWISUDA-20 (1).JPG.jpeg',
  'LETAKWISUDA-21 (1).JPG.jpeg',
  'LETAKWISUDA-23 (1).JPG.jpeg',
  'LETAKWISUDA-24 (1).JPG.jpeg',
  'LETAKWISUDA-28 (1).JPG.jpeg',
  'LETAKWISUDA-34 (1).JPG.jpeg',
  'LETAKWISUDA-37 (1).JPG.jpeg',
  'LETAKWISUDA-55 (1).JPG.jpeg',
  'LETAKWISUDA-106 (1).JPG.jpeg',
  'LETAKWISUDA-108 (1).JPG.jpeg',
  'LETAKWISUDA-133 (1).JPG.jpeg',
  'LETAKWISUDA-141 (1).JPG.jpeg',
  'LETAKWISUDA-142 (1).JPG.jpeg',
  'LETAKWISUDA-184 (1).JPG.jpeg',
  'LETAKWISUDA-187 (1).JPG.jpeg',
  'LETAKWISUDA-231.JPG.jpeg',
  'LETAKWISUDA-233.JPG.jpeg',
  'LETAKWISUDA-235.JPG.jpeg',
  'LETAKWISUDA-256.JPG.jpeg',
  'LETAKWISUDA-266.JPG.jpeg',
  'LETAKWISUDA-276.JPG.jpeg',
  'LETAKWISUDA-277.JPG.jpeg',
  'LETAKWISUDA-291.JPG.jpeg',
  'LETAKWISUDA-312.JPG.jpeg',
  'LETAKWISUDA-320.JPG.jpeg',
  'LETAKWISUDA-349.JPG.jpeg',
  'LETAKWISUDA-381.JPG.jpeg',
  'LETAKWISUDA-384.JPG.jpeg',
  'LETAKWISUDA-386.JPG.jpeg',
  'LETAKWISUDA-419.JPG.jpeg',
  'LETAKWISUDA-9 (1).JPG.jpeg',
];

const INITIAL_VISIBLE_COUNT = 8;

export const PhotoGallerySection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos = showAll
    ? GALLERY_FILES
    : GALLERY_FILES.slice(0, INITIAL_VISIBLE_COUNT);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_FILES.length) % GALLERY_FILES.length
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_FILES.length
    );
  };

  return (
    <motion.section
      id="galeri"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-3 sm:px-6 py-8 space-y-6 scroll-mt-20 border-t border-[#C8A054]/25"
    >
      <div className="text-center space-y-1">
        <p className="font-display-serif text-[11px] uppercase tracking-[0.22em] text-[#DEC07C]">
          Our Moments
        </p>
        <h2 className="font-pinyon text-5xl sm:text-6xl gold-foil-text leading-tight">
          Galeri Foto
        </h2>
        <p className="font-serif text-xs sm:text-sm text-[#F5EFE6]/80">
          Ketuk foto untuk memperbesar ({GALLERY_FILES.length} momen pilihan)
        </p>
      </div>

      {/* Editorial 2-Column Photo Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {visiblePhotos.map((file, idx) => {
          const isWide = idx % 5 === 0;
          return (
            <motion.button
              key={file}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min((idx % 6) * 0.05, 0.25) }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#C8A054]/45 bg-[#1C0308] shadow-[0_12px_28px_rgba(0,0,0,0.45)] cursor-pointer focus:outline-none ${
                isWide ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
              }`}
            >
              <img
                src={`/assets/photos/${encodeURIComponent(file)}`}
                alt={`Foto Prewedding ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24040C]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
            </motion.button>
          );
        })}
      </div>

      {/* Show More / Less Toggle */}
      {GALLERY_FILES.length > INITIAL_VISIBLE_COUNT && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[42px] text-xs font-medium bg-[#1C0308]/75 hover:bg-[#3D0814] text-[#F5E5BD] border border-[#C8A054]/55 rounded-full transition-colors cursor-pointer shadow-sm"
          >
            <Images className="w-4 h-4 text-[#DEC07C]" />
            {showAll
              ? 'Tampilkan Lebih Sedikit'
              : `Lihat Semua Foto (${GALLERY_FILES.length})`}
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-[#120105]/92 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Foto"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F5E5BD] transition-colors cursor-pointer"
              aria-label="Tutup foto"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F5E5BD] transition-colors cursor-pointer"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={GALLERY_FILES[activeIndex]}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              src={`/assets/photos/${encodeURIComponent(GALLERY_FILES[activeIndex])}`}
              alt={`Foto Prewedding ${activeIndex + 1}`}
              className="max-h-[82vh] max-w-[88vw] rounded-2xl border border-[#C8A054]/50 object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F5E5BD] transition-colors cursor-pointer"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-5 text-xs font-serif text-[#F5E5BD]/85 tabular-nums">
              {activeIndex + 1} / {GALLERY_FILES.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
