import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  ChevronDown,
  Disc3,
  LayoutTemplate,
  MailOpen,
  Printer,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BismillahCalligraphy } from './components/BismillahCalligraphy';
import { CallaLilyBouquet } from './components/CallaLilyBouquet';
import { CountdownStrip } from './components/CountdownStrip';
import { CustomizerDrawer } from './components/CustomizerDrawer';
import { FloatingPetals } from './components/FloatingPetals';
import { FloralCornerGarland, FloralDivider } from './components/FloralGarland';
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

type ViewMode = 'editorial' | 'card';

export default function App() {
  const [invitation, setInvitation] = useState<InvitationData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_INVITATION);
      return saved ? { ...DEFAULT_INVITATION, ...JSON.parse(saved) } : DEFAULT_INVITATION;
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
  const [viewMode, setViewMode] = useState<ViewMode>('editorial');
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [petalsEnabled, setPetalsEnabled] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam && toParam.trim()) {
      setGuestName(toParam.trim());
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INVITATION, JSON.stringify(invitation));
    } catch {
      // Ignore storage quota errors
    }
  }, [invitation]);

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
    if (!isAudioPlaying) {
      const started = ambientPlayer.start();
      setIsAudioPlaying(started);
    }
    const target = document.getElementById('mempelai');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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

  const navLinks = [
    { href: '#sampul', label: 'Sampul' },
    { href: '#mempelai', label: 'Mempelai' },
    { href: '#acara', label: 'Waktu & Acara' },
    { href: '#turut-mengundang', label: 'Turut Mengundang' },
    { href: '#denah', label: 'Denah Lokasi' },
    { href: '#rsvp', label: 'RSVP & Doa' },
  ];

  const brideShort = invitation.brideName.split(',')[0].trim();
  const groomShort = invitation.groomName.split(',')[0].trim();
  const brideInitial = brideShort.charAt(0).toUpperCase() || 'N';
  const groomInitial = groomShort.charAt(0).toUpperCase() || 'A';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FCF4F6] text-[#3A0A14] relative">
        {/* Ambient drifting floral petals */}
        {viewMode === 'editorial' && <FloatingPetals active={petalsEnabled} />}

        {/* Mobile Top Navigation Bar (compact <= 56px) */}
        <header className="lg:hidden sticky top-0 z-40 bg-[#2A060C] text-[#FCF4F6] border-b border-white/10 px-4 py-2.5 flex items-center justify-between gap-3">
          <a
            href="#sampul"
            className="font-serif text-lg font-medium tracking-wide whitespace-nowrap shrink-0"
          >
            {brideShort} &amp; {groomShort}
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'editorial' ? 'card' : 'editorial'))}
              className="px-2.5 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {viewMode === 'editorial' ? 'Mode Kartu' : 'Mode Digital'}
            </button>
            <button
              type="button"
              onClick={handleToggleAudio}
              className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label={isAudioPlaying ? 'Matikan musik' : 'Putar musik'}
              title={isAudioPlaying ? 'Matikan musik' : 'Putar musik'}
            >
              {isAudioPlaying ? (
                <Disc3 className="w-4 h-4 animate-spin" style={{ animationDuration: '5s' }} />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsCustomizerOpen(true)}
              className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Sesuaikan undangan"
              title="Sesuaikan undangan"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Desktop Left Fixed Oxblood Botanical Stage */}
        <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:fixed lg:inset-y-0 lg:left-0 lg:w-[320px] xl:w-[360px] bg-[#2A060C] text-[#FCF4F6] overflow-hidden select-none z-30">
          <div className="relative z-10 p-8 space-y-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#EED5DC]/70">
                Walimatul Ursy
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-white leading-tight">
                {brideShort} &amp; {groomShort}
              </h2>
              <p className="mt-1.5 text-xs text-[#EED5DC]/80 tabular-nums">
                {invitation.dayName}, {invitation.dayNumber} {invitation.monthYear}
              </p>
            </div>

            {viewMode === 'editorial' && (
              <nav aria-label="Navigasi Undangan" className="space-y-1.5">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block py-1 text-sm text-[#EED5DC]/85 hover:text-white hover:translate-x-1 transition-all whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}

            {/* Utility Controls */}
            <div className="pt-4 border-t border-white/15 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  setViewMode((prev) => (prev === 'editorial' ? 'card' : 'editorial'))
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <LayoutTemplate className="w-4 h-4" />
                {viewMode === 'editorial' ? 'Tampilan Kartu (9:16)' : 'Tampilan Undangan Digital'}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-white/20 hover:bg-white/10 text-[#FCF4F6] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isAudioPlaying ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      Musik Aktif
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      Putar Musik
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsCustomizerOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-white/20 hover:bg-white/10 text-[#FCF4F6] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Sesuaikan
                </button>
              </div>

              {viewMode === 'editorial' && (
                <button
                  type="button"
                  onClick={() => setPetalsEnabled((p) => !p)}
                  className="w-full text-center py-1 text-[11px] text-[#EED5DC]/70 hover:text-white transition-colors cursor-pointer"
                >
                  {petalsEnabled ? 'Sembunyikan Kelopak Melayang' : 'Tampilkan Kelopak Melayang'}
                </button>
              )}
            </div>
          </div>

          {/* Animated Calla Lily Bouquet anchored at bottom-left */}
          <div className="relative z-0 mt-auto pointer-events-none -mb-3 -ml-3 pr-6">
            <CallaLilyBouquet className="w-full max-w-[290px] h-auto" animate />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:pl-[320px] xl:pl-[360px] relative">
          {viewMode === 'card' ? (
            /* Exact 9:16 Portrait Card Mode */
            <div className="min-h-screen py-8 px-4 sm:px-8 flex flex-col items-center justify-center bg-[#F3E4E8]">
              <div className="mb-4 flex items-center justify-between w-full max-w-[600px]">
                <p className="text-xs text-[#5B0E33]/80">
                  Pratinjau Kartu Undangan (Proporsi Referensi)
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#3A0A14] text-white rounded-md hover:bg-[#5B0E33] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Cetak / Simpan PDF
                </button>
              </div>

              <div className="w-full max-w-[600px] bg-[#FCF4F6] shadow-2xl border border-[#5B0E33]/15 overflow-hidden grid grid-cols-12">
                <div className="col-span-3 bg-[#2A060C] relative flex flex-col justify-end overflow-hidden">
                  <div className="w-[135%] -ml-3 -mb-2 pointer-events-none">
                    <CallaLilyBouquet className="w-full h-auto" animate />
                  </div>
                </div>

                <div className="col-span-9 px-4 sm:px-7 py-6 sm:py-8 text-center flex flex-col justify-between space-y-4">
                  <div className="flex justify-center text-[#5B0E33]">
                    <BismillahCalligraphy className="w-44 sm:w-52 h-auto" />
                  </div>

                  <div className="space-y-2">
                    <h1 className="font-serif text-lg sm:text-2xl text-[#5B0E33] font-medium leading-tight">
                      Assalamualaikum Warahmatullahi Wabarakatuh
                    </h1>
                    <p className="font-serif text-xs sm:text-sm text-[#5B0E33]/90 leading-snug max-w-sm mx-auto">
                      Maha suci Allah SWT yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah perkenankan kami menikahkan putra putri kami:
                    </p>
                  </div>

                  <div className="space-y-1.5 py-1">
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl text-[#5B0E33] font-medium leading-tight">
                        {invitation.brideName}
                      </p>
                      <p className="font-serif text-[11px] sm:text-xs text-[#5B0E33]/85">
                        {invitation.brideParents}
                      </p>
                    </div>
                    <p className="font-serif italic text-xl sm:text-2xl text-[#5B0E33]">&amp;</p>
                    <div>
                      <p className="font-serif text-2xl sm:text-3xl text-[#5B0E33] font-medium leading-tight">
                        {invitation.groomName}
                      </p>
                      <p className="font-serif text-[11px] sm:text-xs text-[#5B0E33]/85">
                        {invitation.groomParents}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="font-serif text-xs sm:text-sm text-[#5B0E33]">
                      Yang insya allah akan dilaksanakan
                    </p>

                    <div className="grid grid-cols-3 items-center gap-2">
                      <div>
                        <p className="font-serif text-sm sm:text-base font-medium text-[#5B0E33]">
                          Akad Nikah
                        </p>
                        <p className="font-serif text-[10px] sm:text-xs text-[#5B0E33]/90">
                          {invitation.akadTime}
                        </p>
                      </div>

                      <div className="bg-[#2A060C] text-white rounded-2xl py-2.5 px-2 mx-auto w-full max-w-[108px]">
                        <p className="font-serif text-xs">{invitation.dayName}</p>
                        <p className="font-serif text-2xl sm:text-3xl font-semibold leading-none my-0.5 tabular-nums">
                          {invitation.dayNumber}
                        </p>
                        <p className="font-serif text-[11px] sm:text-xs">{invitation.monthYear}</p>
                      </div>

                      <div>
                        <p className="font-serif text-sm sm:text-base font-medium text-[#5B0E33]">
                          Resepsi
                        </p>
                        <p className="font-serif text-[10px] sm:text-xs text-[#5B0E33]/90">
                          {invitation.resepsiTime}
                        </p>
                      </div>
                    </div>

                    <div className="font-serif text-xs sm:text-sm text-[#5B0E33]">
                      <p>{invitation.venueLabel}</p>
                      <p className="font-medium">{invitation.venueAddress}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="font-serif text-xs sm:text-sm text-[#5B0E33]/90">
                      Atas kehadiran dan do&apos;a restunya kami ucapkan
                    </p>
                    <p className="font-serif text-base sm:text-xl text-[#5B0E33] font-medium">
                      Waalaikumsalam Warahmatullahi Wabarakatuh
                    </p>
                  </div>

                  <div className="pt-1">
                    <p className="font-serif text-xs sm:text-sm text-[#5B0E33] mb-1.5">
                      Turut Mengundang :
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-left font-serif text-[11px] sm:text-xs text-[#5B0E33]">
                      <ul className="space-y-0.5 list-disc list-inside">
                        {invitation.turutMengundangLeft.map((person, idx) => (
                          <li key={idx}>{person}</li>
                        ))}
                      </ul>
                      <ul className="space-y-0.5 list-disc list-inside">
                        {invitation.turutMengundangRight.map((person, idx) => (
                          <li key={idx}>{person}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <VenueMapDiagram
                      address={invitation.venueAddress}
                      mapsUrl={invitation.mapsUrl}
                      compact
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Interactive Digital Wedding Invitation Experience */
            <div className="relative overflow-hidden">
              {/* Top-Right Cascading Calla Lily Garland */}
              <div className="pointer-events-none absolute top-0 right-0 z-10">
                <FloralCornerGarland className="w-40 sm:w-56 md:w-64 h-auto" />
              </div>

              {/* Cover / Sampul Undangan Digital */}
              <section
                id="sampul"
                className="min-h-[86vh] flex flex-col items-center justify-center px-5 sm:px-10 py-12 relative"
              >
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-lg mx-auto text-center relative bg-white/55 border border-[#5B0E33]/18 rounded-t-[160px] rounded-b-3xl px-6 sm:px-10 pt-14 pb-10 shadow-sm"
                >
                  {/* Inner Arch Hairline */}
                  <div
                    className="pointer-events-none absolute inset-3 rounded-t-[150px] rounded-b-2xl border border-[#5B0E33]/12"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-5">
                    <p className="text-xs tracking-[0.22em] uppercase text-[#5B0E33]/75">
                      Undangan Pernikahan
                    </p>

                    {/* Floral Monogram Crest */}
                    <motion.div
                      initial={{ scale: 0.88, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                      className="w-24 h-24 mx-auto rounded-full bg-[#2A060C] text-[#FCF4F6] flex items-center justify-center shadow-md"
                    >
                      <span className="font-serif text-2xl tracking-wider">
                        {brideInitial} &amp; {groomInitial}
                      </span>
                    </motion.div>

                    <div className="space-y-1.5">
                      <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#3A0A14] leading-tight [text-wrap:balance]">
                        {brideShort} &amp; {groomShort}
                      </h1>
                      <p className="font-serif text-lg text-[#5B0E33] tabular-nums">
                        {invitation.dayName}, {invitation.dayNumber} {invitation.monthYear}
                      </p>
                    </div>

                    {/* Guest Salutation Box */}
                    <div className="pt-4 border-t border-[#5B0E33]/15 max-w-xs mx-auto">
                      <p className="text-xs text-[#5B0E33]/75">
                        Kepada Yth. Bapak/Ibu/Saudara/i
                      </p>
                      <p className="mt-1 font-serif text-xl font-semibold text-[#3A0A14]">
                        {guestName || 'Tamu Undangan'}
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col items-center gap-3">
                      <motion.button
                        type="button"
                        onClick={handleOpenInvitation}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2.5 px-7 py-3 text-sm font-medium bg-[#2A060C] text-white rounded-md hover:bg-[#5B0E33] transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <MailOpen className="w-4 h-4" />
                        Buka Undangan
                      </motion.button>

                      <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-[#5B0E33]/55"
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                {/* Mobile Calla Lily Bouquet Anchor */}
                <div className="lg:hidden mt-8 w-52 mx-auto pointer-events-none bg-[#2A060C] rounded-2xl px-4 pt-4 overflow-hidden shadow-md">
                  <CallaLilyBouquet className="w-full h-auto -mb-2" animate />
                </div>
              </section>

              {/* Main Scrolled Invitation Content */}
              <div className="max-w-3xl mx-auto px-5 sm:px-10 pb-16 space-y-14 relative z-10">
                <FloralDivider />

                {/* Section 1: Bismillah, Salam & Mempelai */}
                <motion.section
                  id="mempelai"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center space-y-6 scroll-mt-14"
                >
                  <div className="flex justify-center text-[#5B0E33]">
                    <BismillahCalligraphy className="w-60 sm:w-72 h-auto" />
                  </div>

                  <div className="space-y-3 max-w-xl mx-auto">
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#5B0E33] leading-tight [text-wrap:balance]">
                      Assalamualaikum Warahmatullahi Wabarakatuh
                    </h2>
                    <p className="font-serif text-base sm:text-lg text-[#5B0E33]/90 leading-relaxed">
                      Maha suci Allah SWT yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah perkenankan kami menikahkan putra putri kami:
                    </p>
                  </div>

                  {/* Couple Names */}
                  <div className="pt-4 space-y-4">
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: 0.08 }}
                    >
                      <p className="font-serif text-4xl sm:text-5xl font-medium text-[#5B0E33] leading-tight [text-wrap:balance]">
                        {invitation.brideName}
                      </p>
                      <p className="mt-1.5 font-serif text-sm sm:text-base text-[#5B0E33]/85">
                        {invitation.brideParents}
                      </p>
                    </motion.div>

                    <div className="font-serif italic text-4xl sm:text-5xl text-[#5B0E33] leading-none py-1">
                      &amp;
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: 0.16 }}
                    >
                      <p className="font-serif text-4xl sm:text-5xl font-medium text-[#5B0E33] leading-tight [text-wrap:balance]">
                        {invitation.groomName}
                      </p>
                      <p className="mt-1.5 font-serif text-sm sm:text-base text-[#5B0E33]/85">
                        {invitation.groomParents}
                      </p>
                    </motion.div>
                  </div>
                </motion.section>

                <FloralDivider />

                {/* Section 2: Waktu & Tempat */}
                <motion.section
                  id="acara"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center space-y-8 scroll-mt-14"
                >
                  <p className="font-serif text-lg sm:text-xl text-[#5B0E33]">
                    Yang insya allah akan dilaksanakan
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-6 max-w-xl mx-auto">
                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#5B0E33]">
                        Akad Nikah
                      </h2>
                      <p className="font-serif text-base text-[#5B0E33]/90 tabular-nums">
                        {invitation.akadTime}
                      </p>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.25 }}
                      className="bg-[#2A060C] text-white rounded-3xl px-7 py-6 mx-auto w-44 shadow-lg"
                    >
                      <p className="font-serif text-lg text-[#EED5DC]">
                        {invitation.dayName}
                      </p>
                      <p className="font-serif text-5xl font-semibold leading-none my-1 tabular-nums">
                        {invitation.dayNumber}
                      </p>
                      <p className="font-serif text-lg text-[#EED5DC]">
                        {invitation.monthYear}
                      </p>
                    </motion.div>

                    <div className="space-y-1">
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#5B0E33]">
                        Resepsi
                      </h2>
                      <p className="font-serif text-base text-[#5B0E33]/90 tabular-nums">
                        {invitation.resepsiTime}
                      </p>
                    </div>
                  </div>

                  <CountdownStrip invitation={invitation} />

                  <div className="space-y-6 max-w-xl mx-auto pt-2">
                    <div className="font-serif text-lg sm:text-xl text-[#5B0E33] space-y-1">
                      <p>{invitation.venueLabel}</p>
                      <p className="font-semibold text-[#3A0A14]">
                        {invitation.venueAddress}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <p className="font-serif text-base sm:text-lg text-[#5B0E33]/90">
                        Atas kehadiran dan do&apos;a restunya kami ucapkan
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl font-medium text-[#5B0E33] [text-wrap:balance]">
                        Waalaikumsalam Warahmatullahi Wabarakatuh
                      </p>
                    </div>
                  </div>
                </motion.section>

                <FloralDivider />

                {/* Section 3: Turut Mengundang */}
                <motion.section
                  id="turut-mengundang"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-xl mx-auto scroll-mt-14"
                >
                  <h2 className="text-center font-serif text-2xl text-[#5B0E33] mb-6">
                    Turut Mengundang :
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 font-serif text-lg text-[#5B0E33] px-4">
                    <ul className="space-y-1.5 list-disc list-inside">
                      {invitation.turutMengundangLeft.map((person, idx) => (
                        <li key={idx}>{person}</li>
                      ))}
                    </ul>
                    <ul className="space-y-1.5 list-disc list-inside">
                      {invitation.turutMengundangRight.map((person, idx) => (
                        <li key={idx}>{person}</li>
                      ))}
                    </ul>
                  </div>
                </motion.section>

                <FloralDivider />

                {/* Section 4: Scan Lokasi & Denah Map */}
                <motion.section
                  id="denah"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="scroll-mt-14"
                >
                  <div className="text-center mb-6">
                    <h2 className="font-serif text-3xl text-[#5B0E33] font-medium">
                      Denah &amp; Lokasi Acara
                    </h2>
                    <p className="mt-1 text-sm text-[#5B0E33]/80">
                      Pindai QR code atau ketuk penanda pada denah untuk petunjuk arah
                    </p>
                  </div>
                  <VenueMapDiagram
                    address={invitation.venueAddress}
                    mapsUrl={invitation.mapsUrl}
                  />
                </motion.section>

                {/* Section 5: RSVP & Guest Wishes */}
                <RsvpAndWishes
                  invitation={invitation}
                  defaultGuestName={guestName}
                  wishes={wishes}
                  onAddWish={handleAddWish}
                />

                {/* Quiet Editorial Footer */}
                <footer className="pt-10 pb-6 border-t border-[#5B0E33]/15 text-center space-y-2">
                  <p className="font-serif text-xl text-[#5B0E33]">
                    {invitation.brideName} &amp; {invitation.groomName}
                  </p>
                  <p className="text-xs text-[#5B0E33]/65">
                    {invitation.dayName}, {invitation.dayNumber} {invitation.monthYear} · {invitation.venueAddress}
                  </p>
                </footer>
              </div>
            </div>
          )}
        </main>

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
