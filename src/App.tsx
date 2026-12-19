import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Disc3, ExternalLink, SlidersHorizontal, Sparkles, VolumeX } from 'lucide-react';
import { BismillahCalligraphy } from './components/BismillahCalligraphy';
import { ClosedEnvelopeCover } from './components/ClosedEnvelopeCover';
import { CountdownStrip } from './components/CountdownStrip';
import { CustomizerDrawer } from './components/CustomizerDrawer';
import { FloatingPetals } from './components/FloatingPetals';
import { LaceEnvelopeFrame, WhiteButterfly } from './components/LaceEnvelopeFrame';
import { LoveStorySection } from './components/LoveStorySection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import {
  BaroqueOvalFrame,
  ManorSketch,
  WhiteCallaDivider,
} from './components/MaroonEditorialSections';
import { FooterTwinFlorals, ScrollBottomFlorals } from './components/ScrollBottomFlorals';
import { ScrollTwinButterflies } from './components/ScrollTwinButterflies';
import { RsvpAndWishes } from './components/RsvpAndWishes';
import { VenueMapDiagram } from './components/VenueMapDiagram';
import {
  DEFAULT_INVITATION,
  INITIAL_WISHES,
  InvitationData,
  WishEntry,
} from './types/invitation';
import { ambientPlayer } from './utils/ambientAudio';

const STORAGE_KEY_INVITATION = 'undangan_digital_data_v1';
const STORAGE_KEY_WISHES = 'undangan_digital_wishes_v1';

export default function App() {
  const [invitation, setInvitation] = useState<InvitationData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_INVITATION);
      if (!saved) return DEFAULT_INVITATION;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_INVITATION,
        ...parsed,
        giftAccounts:
          Array.isArray(parsed.giftAccounts) && parsed.giftAccounts.length > 0
            ? parsed.giftAccounts
            : DEFAULT_INVITATION.giftAccounts,
      };
    } catch {
      return DEFAULT_INVITATION;
    }
  });

  const [wishes, setWishes] = useState<WishEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WISHES);
      return saved ? JSON.parse(saved) : INITIAL_WISHES;
    } catch {
      return INITIAL_WISHES;
    }
  });

  const [guestName, setGuestName] = useState<string>('');
  const [isCoverOpen, setIsCoverOpen] = useState<boolean>(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState<'mempelai' | 'acara' | 'denah' | 'rsvp'>('mempelai');

  useEffect(() => {
    if (!isCoverOpen) return;
    const sectionIds: Array<'mempelai' | 'acara' | 'denah' | 'rsvp'> = [
      'mempelai',
      'acara',
      'denah',
      'rsvp',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as 'mempelai' | 'acara' | 'denah' | 'rsvp';
            if (sectionIds.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isCoverOpen]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam && toParam.trim()) {
      setGuestName(toParam.trim());
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  useEffect(() => {
    return () => {
      ambientPlayer.stop();
    };
  }, []);

  const handleToggleAudio = () => {
    if (isAudioPlaying) {
      ambientPlayer.stop();
      setIsAudioPlaying(false);
    } else {
      const started = ambientPlayer.start();
      setIsAudioPlaying(started);
    }
  };

  const handleOpenInvitation = () => {
    setIsCoverOpen(true);
    if (!isAudioPlaying) {
      const started = ambientPlayer.start();
      setIsAudioPlaying(started);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddWish = (entry: Omit<WishEntry, 'id' | 'createdAt'>) => {
    const next: WishEntry = {
      ...entry,
      id: `wish-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setWishes((prev) => [next, ...prev]);
  };

  const handleResetInvitation = () => {
    setInvitation(DEFAULT_INVITATION);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const brideShort = invitation.brideName.split(',')[0].trim();
  const groomShort = invitation.groomName.split(',')[0].trim();
  const brideInitial = brideShort.charAt(0).toUpperCase() || 'N';
  const groomInitial = groomShort.charAt(0).toUpperCase() || 'A';

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen burgundy-velvet-bg text-[#2D0610] relative overflow-x-hidden">
        {/* Ambient drifting burgundy petals & gold sparkles */}
        <FloatingPetals active={petalsEnabled} />

        {/* Gold Silk Scroll Progress Thread */}
        {isCoverOpen && (
          <motion.div
            style={{ scaleX: smoothScrollProgress }}
            className="fixed top-0 inset-x-0 h-[2.5px] z-50 origin-left bg-gradient-to-r from-[#C8A054] via-[#F7E8C2] to-[#C8A054] pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Scroll-linked twin velvet rose clusters & twin gold butterflies */}
        {isCoverOpen && (
          <>
            <ScrollBottomFlorals />
            <ScrollTwinButterflies />
          </>
        )}

        {/* Desktop Atmospheric Ambient Side Calla Lily */}
        {isCoverOpen && (
          <div
            className="hidden xl:block fixed top-12 right-6 w-36 opacity-75 pointer-events-none select-none z-0"
            aria-hidden="true"
          >
            <img
              src="/assets/custom/calla-lily-hero.png"
              alt=""
              className="w-full h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)]"
            />
          </div>
        )}

        {/* Full-Screen Animated Cover Curtain (Screen 1: Closed Lace Envelope) */}
        <AnimatePresence>
          {!isCoverOpen && (
            <motion.section
              key="cover-curtain"
              id="sampul"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-40 burgundy-velvet-bg text-[#FDF9F5] flex flex-col items-center justify-center px-3 py-5 overflow-y-auto"
            >
              {/* Soft Ambient Candlelight & Velvet Glow */}
              <div
                className="pointer-events-none absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#C8843C]/18 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Top-Right Maroon Lily Bloom (replaces SVG garland) */}
              <motion.img
                src="/assets/custom/lily-bloom.png"
                alt=""
                aria-hidden="true"
                animate={{ rotate: [-12, -8, -12] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-6 -right-6 w-32 sm:w-40 h-auto opacity-95 drop-shadow-[0_12px_22px_rgba(0,0,0,0.55)] select-none"
              />

              <ClosedEnvelopeCover
                brideInitial={brideInitial}
                groomInitial={groomInitial}
                guestName={guestName}
                onOpen={handleOpenInvitation}
                onCustomize={() => setIsCustomizerOpen(true)}
              />
            </motion.section>
          )}
        </AnimatePresence>

        {/* Main Content */}
        {isCoverOpen && (
          /* Mobile-First Luxury Burgundy Editorial Experience */
          <main className="relative z-10 w-full max-w-[520px] mx-auto px-3 sm:px-5 pt-4 pb-28 space-y-6">
            {/* Compact Sticky Floating Top Bar */}
            <motion.header
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="sticky top-3 z-30 flex items-center justify-between gap-2 px-4 py-2.5 rounded-full bg-[#24040C]/85 border border-[#C8A054]/40 text-[#FDF9F5] backdrop-blur-md shadow-lg"
            >
              <button
                type="button"
                onClick={() => setIsCoverOpen(false)}
                className="flex items-center gap-2 text-left cursor-pointer group"
                title="Lihat Sampul Undangan"
              >
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#5B0D22] to-[#2B050F] border border-[#C8A054]/70 flex items-center justify-center font-serif text-xs font-semibold text-[#F5E5BD]">
                  {brideInitial}&amp;{groomInitial}
                </span>
                <span className="font-serif text-base font-medium tracking-wide text-[#F5E5BD] group-hover:text-white transition-colors whitespace-nowrap">
                  {brideShort} &amp; {groomShort}
                </span>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPetalsEnabled((p) => !p)}
                  className={`p-2 rounded-full border transition-colors cursor-pointer ${
                    petalsEnabled
                      ? 'bg-[#5B0D22]/70 border-[#C8A054]/50 text-[#F3E1B6]'
                      : 'bg-white/5 border-white/15 text-white/60'
                  }`}
                  aria-label={petalsEnabled ? 'Sembunyikan kelopak' : 'Tampilkan kelopak'}
                  title={petalsEnabled ? 'Sembunyikan kelopak' : 'Tampilkan kelopak'}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsCustomizerOpen(true)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#C8A054]/35 text-[#F5E5BD] transition-colors cursor-pointer"
                  aria-label="Sesuaikan undangan"
                  title="Sesuaikan undangan"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.header>

            {/* Intro Lace Envelope Medallion: QS. Ar-Rum 21 */}
            <LaceEnvelopeFrame trigger="inView">
              <div className="space-y-3 max-w-[225px] sm:max-w-[250px] mx-auto">
                <p className="font-display-serif text-[10px] tracking-[0.26em] uppercase text-[#9E7834]">
                  QS. Ar-Rum : 21
                </p>
                <p className="font-serif text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#3D0814]">
                  &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.&rdquo;
                </p>
              </div>
            </LaceEnvelopeFrame>

            {/* Section 1: Bismillah & Staggered Baroque Oval Mempelai (Screens 2 & 3) */}
            <motion.section
              id="mempelai"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="px-3 sm:px-6 py-6 text-center space-y-8 scroll-mt-20"
            >
              <div className="flex justify-center text-[#F5E5BD]">
                <BismillahCalligraphy className="w-56 sm:w-64 h-auto" />
              </div>

              <p className="font-serif text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed max-w-sm mx-auto">
                Dengan memohon rahmat &amp; ridho Allah SWT, kami mengundang bapak/ibu/saudara/i untuk hadir pada pernikahan:
              </p>

              {/* Bride Row: Baroque Frame Left + Calligraphic Name Right */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 sm:grid-cols-2 items-center gap-5 pt-2"
              >
                <BaroqueOvalFrame
                  initial={brideInitial}
                  photoSrc="/assets/photos/mempelai-wanita.jpg"
                  photoAlt={invitation.brideName}
                  floralSide="left"
                />
                <div className="space-y-2 text-center sm:text-left">
                  <h2 className="font-pinyon text-4xl sm:text-5xl text-white leading-tight">
                    {invitation.brideName}
                  </h2>
                  <p className="font-serif text-sm text-[#F5EFE6]/85 leading-relaxed">
                    {invitation.brideParents}
                  </p>
                </div>
              </motion.div>

              <div className="font-pinyon text-4xl text-[#F5E5BD] leading-none py-1 select-none">
                &amp;
              </div>

              {/* Groom Row: Calligraphic Name Left + Baroque Frame Right */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 sm:grid-cols-2 items-center gap-5"
              >
                <div className="order-2 sm:order-1 space-y-2 text-center sm:text-right">
                  <h2 className="font-pinyon text-4xl sm:text-5xl text-white leading-tight">
                    {invitation.groomName}
                  </h2>
                  <p className="font-serif text-sm text-[#F5EFE6]/85 leading-relaxed">
                    {invitation.groomParents}
                  </p>
                </div>
                <div className="order-1 sm:order-2">
                  <BaroqueOvalFrame
                    initial={groomInitial}
                    photoSrc="/assets/photos/mempelai-pria.jpg"
                    photoAlt={invitation.groomName}
                    floralSide="right"
                  />
                </div>
              </motion.div>
            </motion.section>

            {/* Section 2: Save the Date + Manor Sketch + Akad & Resepsi (Screens 4 & 5) */}
            <motion.section
              id="acara"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="px-3 sm:px-6 py-8 text-center space-y-8 scroll-mt-20"
            >
              {/* Screen 4: Save the Date Calligraphic Header with Butterfly */}
              <div className="relative inline-block mx-auto">
                <h2 className="font-pinyon text-6xl sm:text-7xl gold-foil-text leading-[0.85]">
                  Save
                  <span className="block text-3xl sm:text-4xl text-[#F5E5BD] my-0.5">
                    the
                  </span>
                  Date
                </h2>
                <div className="pointer-events-none absolute -right-6 bottom-6">
                  <WhiteButterfly className="w-8 h-8" />
                </div>
              </div>

              {/* Month + Akad | Day | Resepsi + Year */}
              <div className="space-y-3 max-w-sm mx-auto">
                <p className="font-display-serif text-sm sm:text-base tracking-[0.25em] uppercase text-[#FAF5EC]">
                  {invitation.monthYear.split(' ')[0] || 'JANUARI'}
                </p>

                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div className="border-y border-[#FAF5EC]/50 py-3 space-y-1">
                    <p className="font-pinyon text-2xl sm:text-3xl text-white leading-none">
                      Akad
                    </p>
                    <p className="font-serif text-xs sm:text-sm text-[#F5EFE6]/90">
                      Pukul {invitation.akadTime.split(' ')[0]} WIB
                    </p>
                  </div>

                  <p className="font-display-serif text-4xl sm:text-5xl font-semibold gold-foil-text tabular-nums px-1">
                    {invitation.dayNumber}
                  </p>

                  <div className="border-y border-[#FAF5EC]/50 py-3 space-y-1">
                    <p className="font-pinyon text-2xl sm:text-3xl text-white leading-none">
                      Resepsi
                    </p>
                    <p className="font-serif text-xs sm:text-sm text-[#F5EFE6]/90">
                      Pukul {invitation.resepsiTime.split(' ')[0]} WIB
                    </p>
                  </div>
                </div>

                <p className="font-display-serif text-base tracking-[0.2em] text-[#FAF5EC]">
                  {invitation.monthYear.split(' ')[1] || '2027'}
                </p>
              </div>

              {/* Architectural Manor Sketch */}
              <ManorSketch />

              {/* Live Animated Countdown */}
              <CountdownStrip invitation={invitation} />

              {/* Screen 5: White Calla Divider + Akad & Resepsi + Google Maps */}
              <div className="pt-4 space-y-7">
                <WhiteCallaDivider />

                <div className="space-y-2">
                  <h3 className="font-pinyon text-4xl sm:text-5xl gold-foil-text">
                    Akad Nikah
                  </h3>
                  <p className="font-serif text-base font-medium text-white">
                    {invitation.dayName}, {invitation.dayNumber} {invitation.monthYear}
                  </p>
                  <p className="font-serif text-sm text-[#F5EFE6]/90 tabular-nums">
                    {invitation.akadTime}
                  </p>
                </div>

                <WhiteCallaDivider />

                <div className="space-y-2">
                  <h3 className="font-pinyon text-4xl sm:text-5xl gold-foil-text">
                    Resepsi
                  </h3>
                  <p className="font-serif text-base font-medium text-white">
                    {invitation.dayName}, {invitation.dayNumber} {invitation.monthYear}
                  </p>
                  <p className="font-serif text-sm text-[#F5EFE6]/90 tabular-nums">
                    {invitation.resepsiTime}
                  </p>
                </div>

                <div className="space-y-1.5 pt-1 max-w-sm mx-auto">
                  <p className="font-display-serif text-xs sm:text-sm tracking-[0.14em] uppercase text-[#F5E5BD]">
                    {invitation.venueLabel}
                  </p>
                  <p className="font-serif text-sm sm:text-base text-[#FAF5EC]/90 leading-relaxed">
                    {invitation.venueAddress}
                  </p>
                  <div className="pt-3">
                    <a
                      href={invitation.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-medium bg-[#D2B48C] hover:bg-[#DEC07C] text-[#24040C] rounded-md transition-colors shadow-sm"
                    >
                      Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Section 3: Turut Mengundang on Maroon Curtain */}
            <motion.section
              id="turut-mengundang"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="px-4 sm:px-6 py-6 text-center scroll-mt-20 border-t border-[#C8A054]/25"
            >
              <p className="font-display-serif text-[11px] uppercase tracking-[0.22em] text-[#DEC07C] font-medium">
                Keluarga Besar
              </p>
              <h2 className="mt-1 mb-5 font-pinyon text-4xl sm:text-5xl gold-foil-text">
                Turut Mengundang
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 font-serif text-sm sm:text-base text-[#FAF5EC] text-left">
                <ul className="space-y-2 bg-[#1C0308]/50 border border-[#C8A054]/30 rounded-2xl p-4">
                  {invitation.turutMengundangLeft.map((person, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#DEC07C] shrink-0" />
                      <span>{person}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2 bg-[#1C0308]/50 border border-[#C8A054]/30 rounded-2xl p-4">
                  {invitation.turutMengundangRight.map((person, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#DEC07C] shrink-0" />
                      <span>{person}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>

            {/* Section 4: Scan Lokasi & Denah Map */}
            <motion.section
              id="denah"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAF5EC] rounded-3xl border-2 border-[#E3D7C5] px-5 sm:px-8 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)] scroll-mt-20"
            >
              <div className="text-center mb-6">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#9E7834] font-medium">
                  Petunjuk Arah
                </p>
                <h2 className="mt-1 font-serif text-3xl text-[#3D0814] font-semibold">
                  Denah &amp; Lokasi Acara
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#5A1A29]/80">
                  Pindai QR code atau ketuk penanda pada denah untuk petunjuk arah
                </p>
              </div>
              <VenueMapDiagram
                address={invitation.venueAddress}
                mapsUrl={invitation.mapsUrl}
              />
            </motion.section>

            {/* Section 5: Love Story Timeline */}
            <LoveStorySection
              brideInitial={brideInitial}
              groomInitial={groomInitial}
            />

            {/* Section 6: Galeri Foto */}
            <PhotoGallerySection />

            {/* Section 7: Wedding Gift (Screen 6) & RSVP */}
            <div className="px-2 sm:px-4 py-4">
              <RsvpAndWishes
                invitation={invitation}
                defaultGuestName={guestName}
                wishes={wishes}
                onAddWish={handleAddWish}
              />
            </div>

            {/* Velvet Burgundy Footer with Twin Blooming Side Florals */}
            <footer className="relative pt-2 pb-8 text-center text-[#F5E5BD] overflow-hidden rounded-b-3xl">
              <FooterTwinFlorals />
              <div className="relative z-10 -mt-10 px-4 space-y-2.5">
                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-[#5B0D22] to-[#24040C] border border-[#C8A054]/70 flex items-center justify-center shadow-md">
                  <span className="font-serif text-sm font-semibold gold-foil-text">
                    {brideInitial}&amp;{groomInitial}
                  </span>
                </div>
                <p className="font-serif text-2xl font-semibold gold-foil-text">
                  {invitation.brideName} &amp; {invitation.groomName}
                </p>
                <p className="text-xs text-[#DEC07C]/80">
                  {invitation.dayName}, {invitation.dayNumber} {invitation.monthYear} · {invitation.venueAddress}
                </p>
              </div>
            </footer>

            {/* Floating Mobile-First Bottom Glassmorphic Navigation Dock */}
            <motion.nav
              aria-label="Navigasi Cepat Undangan"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="fixed bottom-4 inset-x-0 z-30 flex justify-center px-3 pointer-events-none"
            >
              <div className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-full bg-[#24040C]/90 border border-[#C8A054]/55 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-md">
                {[
                  { id: 'mempelai', label: 'Mempelai' },
                  { id: 'acara', label: 'Acara' },
                  { id: 'galeri', label: 'Galeri' },
                  { id: 'denah', label: 'Lokasi' },
                  { id: 'rsvp', label: 'RSVP' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="px-3 py-2 text-[11px] sm:text-xs font-medium text-[#F5E5BD] hover:text-[#24040C] hover:bg-[#DEC07C] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}

                <div className="w-px h-5 bg-[#C8A054]/30 mx-0.5" aria-hidden="true" />

                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="p-2 rounded-full bg-gradient-to-br from-[#5B0D22] to-[#3D0814] border border-[#C8A054]/60 text-[#F5E5BD] hover:brightness-110 transition-all cursor-pointer"
                  aria-label={isAudioPlaying ? 'Matikan musik' : 'Putar musik'}
                  title={isAudioPlaying ? 'Matikan musik' : 'Putar musik'}
                >
                  {isAudioPlaying ? (
                    <Disc3 className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                  ) : (
                    <VolumeX className="w-4 h-4 opacity-80" />
                  )}
                </button>
              </div>
            </motion.nav>
          </main>
        )}

        <CustomizerDrawer
          isOpen={isCustomizerOpen}
          onClose={() => setIsCustomizerOpen(false)}
          invitation={invitation}
          onUpdate={setInvitation}
          onReset={handleResetInvitation}
        />
      </div>
    </MotionConfig>
  );
}
