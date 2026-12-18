import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, HeartHandshake, Send } from 'lucide-react';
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
            </label>
            <textarea
              id="guest-message"
              required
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
    </section>
  );
};
