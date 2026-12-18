import React, { useState } from 'react';
<<<<<<< HEAD
import { motion } from 'motion/react';
import { Check, Copy, HeartHandshake, Send } from 'lucide-react';
=======
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Gift, HeartHandshake, Send } from 'lucide-react';
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
import { InvitationData, WishEntry } from '../types/invitation';
import { GiftBoxSketch } from './MaroonEditorialSections';

interface RsvpAndWishesProps {
  invitation: InvitationData;
  defaultGuestName: string;
  wishes: WishEntry[];
  onAddWish: (entry: Omit<WishEntry, 'id' | 'createdAt'>) => void;
}

export const RsvpAndWishes: React.FC<RsvpAndWishesProps> = ({
  invitation,
  defaultGuestName,
  wishes,
  onAddWish,
}) => {
  const [name, setName] = useState(defaultGuestName);
  const [attendance, setAttendance] = useState<'Hadir' | 'Berhalangan'>('Hadir');
  const [guests, setGuests] = useState<number>(2);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedAccountIdx, setCopiedAccountIdx] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    onAddWish({
      name: name.trim(),
      attendance,
      guests: attendance === 'Hadir' ? guests : 0,
      message: message.trim(),
    });

    setMessage('');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3500);
  };

  const handleCopyAccount = async (accountNumber: string, index: number) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccountIdx(index);
      window.setTimeout(() => setCopiedAccountIdx((prev) => (prev === index ? null : prev)), 2000);
    } catch {
      setCopiedAccountIdx(null);
    }
  };

  const attendingCount = wishes
    .filter((w) => w.attendance === 'Hadir')
    .reduce((sum, w) => sum + (w.guests || 1), 0);

  return (
<<<<<<< HEAD
    <section id="rsvp" className="w-full scroll-mt-16 space-y-12">
      {/* Screen 6: Wedding Gift Directly on Maroon Curtain */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="text-center space-y-5 px-2"
      >
        <h2 className="font-pinyon text-5xl sm:text-6xl gold-foil-text leading-tight">
          Wedding Gift
        </h2>

        <GiftBoxSketch className="w-16 h-16 mx-auto" />

        <p className="font-serif text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed max-w-sm mx-auto">
          Doa restu dan kehadiran Anda merupakan karunia yang sangat berarti bagi kami.
        </p>
        <p className="font-serif text-sm sm:text-base text-[#F5EFE6]/90 leading-relaxed max-w-sm mx-auto">
          Namun, jika memberi adalah ungkapan tanda kasih, Anda dapat memberi melalui dibawah ini.
        </p>

        {/* Bank Accounts Directly on Maroon Curtain */}
        <div className="pt-3 space-y-7">
          {invitation.giftAccounts.map((account, idx) => (
            <div key={`${account.bankName}-${account.accountNumber}`} className="space-y-1.5">
              <p className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-white tabular-nums">
                {account.accountNumber}
              </p>
              <p className="font-serif text-base text-[#F5E5BD]">
                {account.bankName}
              </p>
              <p className="font-serif text-sm text-[#F5EFE6]/85">
                a.n. {account.accountHolder}
              </p>
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => handleCopyAccount(account.accountNumber, idx)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 min-h-[36px] text-xs font-medium bg-[#D2B48C] hover:bg-[#DEC07C] text-[#24040C] rounded-md transition-colors whitespace-nowrap cursor-pointer shadow-sm"
                >
                  {copiedAccountIdx === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* RSVP & Wishes Section */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="pt-4 border-t border-[#C8A054]/25"
      >
        <div className="text-center">
          <h3 className="font-pinyon text-4xl sm:text-5xl gold-foil-text leading-tight">
            Konfirmasi &amp; Doa
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#F3E1B6]/80">
            {wishes.length} ucapan tertulis · {attendingCount} tamu terkonfirmasi hadir
          </p>
        </div>

        {/* RSVP Form on Maroon Velvet */}
        <form
          onSubmit={handleSubmit}
          className="mt-6 bg-[#1C0308]/60 border border-[#C8A054]/40 rounded-2xl p-4 sm:p-6 space-y-4 backdrop-blur-xs shadow-xl"
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="guest-name" className="block text-xs font-medium text-[#F3E1B6] mb-1.5">
                Nama Lengkap
              </label>
              <input
                id="guest-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Bapak Hendra & Istri"
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#2D0610]/70 border border-[#C8A054]/40 rounded-xl text-[#FAF5EC] placeholder:text-[#F3E1B6]/40 focus:outline-none focus:border-[#DEC07C]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#F3E1B6] mb-1.5">
                Konfirmasi Kehadiran
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#2D0610]/80 border border-[#C8A054]/30 rounded-xl">
                <button
                  type="button"
                  onClick={() => setAttendance('Hadir')}
                  className={`py-2.5 min-h-[42px] text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    attendance === 'Hadir'
                      ? 'bg-[#D2B48C] text-[#24040C] shadow-xs'
                      : 'text-[#F5E5BD]/80 hover:text-white'
                  }`}
                >
                  Insya Allah Hadir
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('Berhalangan')}
                  className={`py-2.5 min-h-[42px] text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    attendance === 'Berhalangan'
                      ? 'bg-[#D2B48C] text-[#24040C] shadow-xs'
                      : 'text-[#F5E5BD]/80 hover:text-white'
                  }`}
                >
                  Berhalangan
                </button>
              </div>
            </div>
          </div>

          {attendance === 'Hadir' && (
            <div>
              <label htmlFor="guest-count" className="block text-xs font-medium text-[#F3E1B6] mb-1.5">
                Jumlah Tamu
              </label>
              <select
                id="guest-count"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#2D0610]/70 border border-[#C8A054]/40 rounded-xl text-[#FAF5EC] focus:outline-none focus:border-[#DEC07C]"
              >
                <option value={1}>1 Orang</option>
                <option value={2}>2 Orang</option>
                <option value={3}>3 Orang</option>
                <option value={4}>4 Orang (Keluarga)</option>
              </select>
            </div>
          )}

          <div>
            <label htmlFor="guest-message" className="block text-xs font-medium text-[#F3E1B6] mb-1.5">
              Ucapan &amp; Doa untuk Kedua Mempelai
=======
    <section id="rsvp" className="w-full scroll-mt-16">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#9E7834] font-medium">
          Kehadiran &amp; Doa
        </p>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-[#3D0814] font-semibold">
          Konfirmasi &amp; Doa Restu
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-[#5A1A29]/80">
          {wishes.length} ucapan tertulis · {attendingCount} tamu terkonfirmasi hadir
        </p>
      </div>

      {/* Digital Gift / Tanda Kasih Toggle */}
      <div className="mt-5 flex justify-center">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowGift((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-medium bg-[#FAF2EA] border border-[#C8A054]/60 text-[#3D0814] rounded-full hover:bg-[#F3E1B6]/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        >
          <Gift className="w-4 h-4 text-[#9E7834]" />
          {showGift ? 'Tutup Tanda Kasih' : 'Kirim Tanda Kasih'}
        </motion.button>
      </div>

      <AnimatePresence>
        {showGift && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 p-5 rounded-2xl bg-gradient-to-br from-[#5B0D22] via-[#3D0814] to-[#24040C] border border-[#C8A054]/55 text-[#FDF9F5] text-center shadow-lg relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#D4AF6A]/15 blur-2xl"
                aria-hidden="true"
              />
              <p className="text-xs text-[#F3E1B6]/90 leading-relaxed">
                Doa restu Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami. Namun apabila berkenan memberi tanda kasih:
              </p>
              <div className="mt-4 pt-3.5 border-t border-[#C8A054]/30">
                <p className="font-serif text-lg font-semibold text-[#F5E5BD]">
                  {invitation.giftBankName}
                </p>
                <p className="mt-1 font-sans text-lg font-semibold tracking-widest text-white tabular-nums">
                  {invitation.giftAccountNumber}
                </p>
                <p className="mt-0.5 text-xs text-[#F3E1B6]/80">
                  a.n. {invitation.giftAccountHolder}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium bg-gradient-to-r from-[#DEC07C] to-[#C8A054] text-[#24040C] rounded-full hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  {copiedAccount ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Nomor Rekening Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Salin Nomor Rekening
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RSVP Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 bg-[#FFFDF9] border border-[#C8A054]/45 rounded-2xl p-4 sm:p-6 space-y-4 shadow-sm"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="guest-name" className="block text-xs font-medium text-[#5B0D22] mb-1.5">
              Nama Lengkap
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
            </label>
            <textarea
              id="guest-message"
              required
<<<<<<< HEAD
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan doa terbaik Anda untuk Nurjannah & Afrido..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#2D0610]/70 border border-[#C8A054]/40 rounded-xl text-[#FAF5EC] placeholder:text-[#F3E1B6]/40 focus:outline-none focus:border-[#DEC07C]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5E5BD]">
                <HeartHandshake className="w-4 h-4 text-[#DEC07C] shrink-0" />
                Terima kasih, ucapan dan konfirmasi Anda telah tersimpan.
              </span>
            ) : (
              <span className="text-xs text-[#F3E1B6]/65">
                Ucapan akan langsung tampil pada daftar doa di bawah.
              </span>
            )}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] text-xs font-semibold bg-[#D2B48C] hover:bg-[#DEC07C] text-[#24040C] rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Kirim Ucapan
            </motion.button>
          </div>
        </form>

        {/* Wishes Feed */}
        <div className="mt-6 space-y-3">
          {wishes.map((wish, idx) => (
            <motion.article
              key={wish.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className="p-4 rounded-2xl bg-[#1C0308]/55 border border-[#C8A054]/30 text-[#FAF5EC] shadow-2xs"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-serif text-lg font-semibold text-[#F5E5BD]">
                  {wish.name}
                </h4>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#3D0814] text-[#F3E1B6] border border-[#C8A054]/35">
                  {wish.attendance}
                  {wish.attendance === 'Hadir' && wish.guests > 0 ? ` · ${wish.guests} Tamu` : ''}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF5EC]/85">
                {wish.message}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
=======
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bapak Hendra & Istri"
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF2EA]/60 border border-[#C8A054]/40 rounded-xl text-[#2D0610] placeholder:text-[#5A1A29]/40 focus:outline-none focus:border-[#5B0D22]"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#5B0D22] mb-1.5">
              Konfirmasi Kehadiran
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F8EFE7] border border-[#C8A054]/30 rounded-xl">
              <button
                type="button"
                onClick={() => setAttendance('Hadir')}
                className={`py-2.5 min-h-[42px] text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  attendance === 'Hadir'
                    ? 'bg-gradient-to-r from-[#5B0D22] to-[#3D0814] text-[#F5E5BD] shadow-xs'
                    : 'text-[#5B0D22] hover:bg-white/60'
                }`}
              >
                Insya Allah Hadir
              </button>
              <button
                type="button"
                onClick={() => setAttendance('Berhalangan')}
                className={`py-2.5 min-h-[42px] text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  attendance === 'Berhalangan'
                    ? 'bg-gradient-to-r from-[#5B0D22] to-[#3D0814] text-[#F5E5BD] shadow-xs'
                    : 'text-[#5B0D22] hover:bg-white/60'
                }`}
              >
                Berhalangan
              </button>
            </div>
          </div>
        </div>

        {attendance === 'Hadir' && (
          <div>
            <label htmlFor="guest-count" className="block text-xs font-medium text-[#5B0D22] mb-1.5">
              Jumlah Tamu
            </label>
            <select
              id="guest-count"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAF2EA]/60 border border-[#C8A054]/40 rounded-xl text-[#2D0610] focus:outline-none focus:border-[#5B0D22]"
            >
              <option value={1}>1 Orang</option>
              <option value={2}>2 Orang</option>
              <option value={3}>3 Orang</option>
              <option value={4}>4 Orang (Keluarga)</option>
            </select>
          </div>
        )}

        <div>
          <label htmlFor="guest-message" className="block text-xs font-medium text-[#5B0D22] mb-1.5">
            Ucapan &amp; Doa untuk Kedua Mempelai
          </label>
          <textarea
            id="guest-message"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan doa terbaik Anda untuk Nurjannah & Afrido..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF2EA]/60 border border-[#C8A054]/40 rounded-xl text-[#2D0610] placeholder:text-[#5A1A29]/40 focus:outline-none focus:border-[#5B0D22]"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          {submitted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B0D22]">
              <HeartHandshake className="w-4 h-4 text-[#9E7834] shrink-0" />
              Terima kasih, ucapan dan konfirmasi Anda telah tersimpan.
            </span>
          ) : (
            <span className="text-xs text-[#5A1A29]/65">
              Ucapan akan langsung tampil pada daftar doa di bawah.
            </span>
          )}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] text-xs font-medium bg-gradient-to-r from-[#5B0D22] to-[#3D0814] text-[#F5E5BD] border border-[#C8A054]/45 rounded-full hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
            Kirim Ucapan
          </motion.button>
        </div>
      </form>

      {/* Wishes Feed */}
      <div className="mt-6 space-y-3">
        {wishes.map((wish, idx) => (
          <motion.article
            key={wish.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
            className="p-4 rounded-2xl bg-[#FFFDF9]/90 border border-[#C8A054]/30 shadow-2xs"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#3D0814]">
                {wish.name}
              </h3>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F8EFE7] text-[#5B0D22] border border-[#C8A054]/35">
                {wish.attendance}
                {wish.attendance === 'Hadir' && wish.guests > 0 ? ` · ${wish.guests} Tamu` : ''}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#2D0610]/85">
              {wish.message}
            </p>
          </motion.article>
        ))}
      </div>
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec
    </section>
  );
};
