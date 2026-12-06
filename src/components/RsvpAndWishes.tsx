import React, { useState } from 'react';
import { Check, Copy, Gift, Send } from 'lucide-react';
import { InvitationData, WishEntry } from '../types/invitation';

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
  const [showGift, setShowGift] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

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

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(invitation.giftAccountNumber);
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      setCopiedAccount(false);
    }
  };

  const attendingCount = wishes
    .filter((w) => w.attendance === 'Hadir')
    .reduce((sum, w) => sum + (w.guests || 1), 0);

  return (
    <section id="rsvp" className="w-full max-w-2xl mx-auto pt-10 border-t border-[#5B0E33]/15">
      <div className="text-center">
        <h2 className="font-serif text-3xl sm:text-4xl text-[#5B0E33] font-medium">
          Konfirmasi Kehadiran &amp; Doa Restu
        </h2>
        <p className="mt-2 text-sm text-[#5B0E33]/80">
          {wishes.length} ucapan tertulis · {attendingCount} tamu terkonfirmasi hadir
        </p>
      </div>

      {/* Digital Gift / Tanda Kasih Toggle */}
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setShowGift((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#5B0E33]/30 text-[#5B0E33] rounded-md hover:bg-[#F8EAEE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Gift className="w-4 h-4" />
          {showGift ? 'Tutup Tanda Kasih' : 'Kirim Tanda Kasih'}
        </button>
      </div>

      {showGift && (
        <div className="mt-4 p-5 bg-white border border-[#5B0E33]/15 rounded-xl text-center">
          <p className="text-xs text-[#5B0E33]/75">
            Doa restu Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami. Namun apabila berkenan memberi tanda kasih:
          </p>
          <div className="mt-3 pt-3 border-t border-[#5B0E33]/10">
            <p className="font-serif text-lg font-semibold text-[#3A0A14]">
              {invitation.giftBankName}
            </p>
            <p className="mt-1 font-sans text-base font-semibold tracking-wider text-[#5B0E33] tabular-nums">
              {invitation.giftAccountNumber}
            </p>
            <p className="mt-0.5 text-xs text-[#5B0E33]/80">
              a.n. {invitation.giftAccountHolder}
            </p>
            <button
              type="button"
              onClick={handleCopyAccount}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#3A0A14] text-white rounded-md hover:bg-[#5B0E33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
      )}

      {/* RSVP Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 bg-white border border-[#5B0E33]/15 rounded-xl p-5 sm:p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="guest-name" className="block text-xs font-medium text-[#5B0E33] mb-1.5">
              Nama Lengkap
            </label>
            <input
              id="guest-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bapak Hendra & Istri"
              className="w-full px-3.5 py-2.5 text-sm bg-[#FCF4F6] border border-[#5B0E33]/20 rounded-md text-[#3A0A14] placeholder:text-[#5B0E33]/40 focus:outline-none focus:border-[#5B0E33]"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#5B0E33] mb-1.5">
              Konfirmasi Kehadiran
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F8EAEE] rounded-md">
              <button
                type="button"
                onClick={() => setAttendance('Hadir')}
                className={`py-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  attendance === 'Hadir'
                    ? 'bg-[#3A0A14] text-white'
                    : 'text-[#5B0E33] hover:bg-white/60'
                }`}
              >
                Insya Allah Hadir
              </button>
              <button
                type="button"
                onClick={() => setAttendance('Berhalangan')}
                className={`py-2 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  attendance === 'Berhalangan'
                    ? 'bg-[#3A0A14] text-white'
                    : 'text-[#5B0E33] hover:bg-white/60'
                }`}
              >
                Berhalangan
              </button>
            </div>
          </div>
        </div>

        {attendance === 'Hadir' && (
          <div>
            <label htmlFor="guest-count" className="block text-xs font-medium text-[#5B0E33] mb-1.5">
              Jumlah Tamu
            </label>
            <select
              id="guest-count"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full sm:w-48 px-3.5 py-2.5 text-sm bg-[#FCF4F6] border border-[#5B0E33]/20 rounded-md text-[#3A0A14] focus:outline-none focus:border-[#5B0E33]"
            >
              <option value={1}>1 Orang</option>
              <option value={2}>2 Orang</option>
              <option value={3}>3 Orang</option>
              <option value={4}>4 Orang (Keluarga)</option>
            </select>
          </div>
        )}

        <div>
          <label htmlFor="guest-message" className="block text-xs font-medium text-[#5B0E33] mb-1.5">
            Ucapan &amp; Doa untuk Kedua Mempelai
          </label>
          <textarea
            id="guest-message"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan doa terbaik Anda untuk Nurjannah & Afrido..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#FCF4F6] border border-[#5B0E33]/20 rounded-md text-[#3A0A14] placeholder:text-[#5B0E33]/40 focus:outline-none focus:border-[#5B0E33]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {submitted ? (
            <span className="text-xs font-medium text-[#3A0A14]">
              Terima kasih, ucapan dan konfirmasi Anda telah tersimpan.
            </span>
          ) : (
            <span className="text-xs text-[#5B0E33]/65">
              Ucapan akan langsung tampil pada daftar doa di bawah.
            </span>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#3A0A14] text-white rounded-md hover:bg-[#5B0E33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Kirim Ucapan
          </button>
        </div>
      </form>

      {/* Wishes Feed (clean editorial divider list, no cards-within-cards or pill clutter) */}
      <div className="mt-8 divide-y divide-[#5B0E33]/12">
        {wishes.map((wish) => (
          <article key={wish.id} className="py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#3A0A14]">
                {wish.name}
              </h3>
              <span className="text-xs text-[#5B0E33]/75">
                {wish.attendance}
                {wish.attendance === 'Hadir' && wish.guests > 0 ? ` · ${wish.guests} Tamu` : ''}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#3A0A14]/85">
              {wish.message}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
