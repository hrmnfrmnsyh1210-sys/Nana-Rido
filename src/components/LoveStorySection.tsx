import React from 'react';
import { motion } from 'motion/react';

interface LoveStorySectionProps {
  brideInitial: string;
  groomInitial: string;
}

const STORY_CHAPTERS = [
  {
    title: 'Awal Pertemuan',
    body: 'Tidak ada yang benar-benar kebetulan di dunia ini. Setiap pertemuan telah diatur dengan indah, hanya menunggu waktu yang tepat untuk terjadi. Berawal dari sebuah perkenalan sederhana, tanpa banyak rencana atau harapan berlebihan, kami dipertemukan dalam cara yang tidak pernah kami duga sebelumnya.',
  },
  {
    title: 'Perjalanan Bersama',
    body: 'Seiring berjalannya waktu, kebersamaan kecil yang kami lalui perlahan tumbuh menjadi sesuatu yang lebih berarti. Dalam setiap cerita, tentu ada tawa, ada juga tantangan. Namun dari situlah kami belajar untuk saling memahami, menerima, dan melengkapi satu sama lain.',
  },
  {
    title: 'Komitmen',
    body: 'Hingga akhirnya kami menyadari bahwa perjalanan ini bukan lagi tentang dua orang yang berjalan sendiri, melainkan tentang dua hati yang memilih untuk melangkah bersama. Dengan penuh rasa syukur dan keyakinan, kami memutuskan untuk mengikat janji suci dan memulai babak baru dalam kehidupan.',
  },
];

/**
 * Love Story section matching the TikTok reference:
 * Twin overlapping Polaroids with wax seal & lily accent, gold script header,
 * and vertical heart-pinned timeline.
 */
export const LoveStorySection: React.FC<LoveStorySectionProps> = ({
  brideInitial,
  groomInitial,
}) => {
  return (
    <motion.section
      id="love-story"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="px-4 sm:px-6 py-8 space-y-8 scroll-mt-20"
    >
      {/* Twin Tilted Polaroid Frames with Wax Seal & Maroon Lily */}
      <div className="relative flex items-center justify-center pt-2 pb-1">
        <div className="relative flex items-center justify-center">
          {/* Left Polaroid (love-story-1.jpg) */}
          <motion.div
            initial={{ opacity: 0, rotate: -10, x: -16 }}
            whileInView={{ opacity: 1, rotate: -6, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative w-32 sm:w-36 bg-[#FAF6EE] p-2 pb-6 shadow-[0_14px_30px_rgba(0,0,0,0.55)] -mr-3 z-10"
          >
            <div className="relative aspect-square overflow-hidden bg-[#3D0814]">
              <img
                src="/assets/photos/love-story-1.jpg"
                alt="Momen Pertama"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Maroon Wax Seal on Bottom-Left Polaroid */}
            <div className="pointer-events-none absolute -bottom-3 -left-3 w-9 h-9 rounded-full bg-gradient-to-br from-[#8F1D3A] via-[#5E0E23] to-[#2B040D] border border-[#3B0613] shadow-md flex items-center justify-center">
              <span className="font-pinyon text-xs text-[#F5E5BD]">
                {brideInitial}{groomInitial}
              </span>
            </div>
          </motion.div>

          {/* Right Polaroid (love-story-2.jpg) */}
          <motion.div
            initial={{ opacity: 0, rotate: 10, x: 16 }}
            whileInView={{ opacity: 1, rotate: 6, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="relative w-32 sm:w-36 bg-[#FAF6EE] p-2 pb-6 shadow-[0_14px_30px_rgba(0,0,0,0.55)] z-20"
          >
            <div className="relative aspect-square overflow-hidden bg-[#3D0814]">
              <img
                src="/assets/photos/love-story-2.jpg"
                alt="Perjalanan Cinta"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Maroon Lily Accent on Top-Right Polaroid */}
            <img
              src="/assets/custom/lily-bloom.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -right-6 w-16 h-auto rotate-12 drop-shadow-lg select-none"
            />
          </motion.div>
        </div>
      </div>

      {/* Gold Script Header */}
      <h2 className="text-center font-pinyon text-5xl sm:text-6xl gold-foil-text leading-tight">
        Love Story
      </h2>

      {/* Vertical Heart Timeline */}
      <div className="relative pl-7 sm:pl-8 space-y-7 max-w-md mx-auto">
        {/* Vertical Connecting Line */}
        <div
          className="absolute left-[11px] top-3 bottom-4 w-px bg-[#FAF5EC]/40"
          aria-hidden="true"
        />

        {STORY_CHAPTERS.map((chapter, idx) => (
          <motion.div
            key={chapter.title}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
            className="relative"
          >
            {/* White Heart Node */}
            <span
              className="absolute -left-[25px] sm:-left-[29px] top-1.5 text-[#FAF5EC] text-sm leading-none drop-shadow"
              aria-hidden="true"
            >
              &#10084;
            </span>

            <h3 className="font-pinyon text-3xl sm:text-4xl text-white leading-tight mb-1.5">
              {chapter.title}
            </h3>
            <p className="font-serif text-xs sm:text-sm text-[#FAF5EC]/88 leading-relaxed">
              {chapter.body}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
