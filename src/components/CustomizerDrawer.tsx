import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, RotateCcw, Share2, X } from 'lucide-react';
import { InvitationData } from '../types/invitation';

interface CustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  invitation: InvitationData;
  onUpdate: (next: InvitationData) => void;
  onReset: () => void;
}

export const CustomizerDrawer: React.FC<CustomizerDrawerProps> = ({
  isOpen,
  onClose,
  invitation,
  onUpdate,
  onReset,
}) => {
  const [guestLinkName, setGuestLinkName] = useState('Bapak/Ibu Tamu Undangan');
  const [copiedLink, setCopiedLink] = useState(false);

  const shareUrl = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(
    guestLinkName.trim() || 'Tamu Undangan'
  )}`;

  const handleCopyGuestLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleWhatsAppShare = () => {
    const text = `Assalamualaikum Warahmatullahi Wabarakatuh.\n\nDengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i *${guestLinkName}* untuk menghadiri acara pernikahan:\n\n*${invitation.brideName}* & *${invitation.groomName}*\n${invitation.dayName}, ${invitation.dayNumber} ${invitation.monthYear}\n\nBuka undangan digital:\n${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const updateField = <K extends keyof InvitationData>(key: K, value: InvitationData[K]) => {
    onUpdate({
      ...invitation,
      [key]: value,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#1A0208]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Sesuaikan Undangan"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FDF9F5] text-[#2D0610] h-full overflow-y-auto shadow-2xl border-l border-[#C8A054]/40 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#C8A054]/30">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#3D0814]">
                  Sesuaikan Undangan
                </h2>
                <p className="text-xs text-[#5A1A29]/75">
                  Ubah data mempelai atau buat tautan tamu WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#5B0D22] hover:bg-[#F8EFE7] transition-colors cursor-pointer"
                aria-label="Tutup panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Personalized Guest Link Generator */}
            <div className="mt-5 p-4 bg-white border border-[#C8A054]/40 rounded-2xl space-y-3 shadow-2xs">
              <h3 className="font-serif text-lg font-semibold text-[#3D0814]">
                Buat Tautan Tamu Khusus
              </h3>
              <div>
                <label htmlFor="share-guest-name" className="block text-xs font-medium text-[#5B0D22] mb-1">
                  Nama Tamu Undangan
                </label>
                <input
                  id="share-guest-name"
                  type="text"
                  value={guestLinkName}
                  onChange={(e) => setGuestLinkName(e.target.value)}
                  className="w-full px-3 py-2 min-h-[42px] text-sm bg-[#FAF2EA]/60 border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyGuestLink}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#3D0814] text-[#F5E5BD] rounded-full hover:bg-[#5B0D22] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedLink ? 'Tautan Tersalin' : 'Salin Tautan'}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium border border-[#C8A054]/60 text-[#3D0814] rounded-full hover:bg-[#F8EFE7] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#9E7834]" />
                  Kirim via WhatsApp
                </button>
              </div>
            </div>

            {/* Edit Invitation Fields */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold text-[#3D0814]">
                  Data Mempelai &amp; Acara
                </h3>
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#5B0D22] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Bawaan
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5B0D22] mb-1">
                  Nama Mempelai Wanita
                </label>
                <input
                  type="text"
                  value={invitation.brideName}
                  onChange={(e) => updateField('brideName', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5B0D22] mb-1">
                  Keterangan Orang Tua Mempelai Wanita
                </label>
                <input
                  type="text"
                  value={invitation.brideParents}
                  onChange={(e) => updateField('brideParents', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5B0D22] mb-1">
                  Nama Mempelai Pria
                </label>
                <input
                  type="text"
                  value={invitation.groomName}
                  onChange={(e) => updateField('groomName', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5B0D22] mb-1">
                  Keterangan Orang Tua Mempelai Pria
                </label>
                <input
                  type="text"
                  value={invitation.groomParents}
                  onChange={(e) => updateField('groomParents', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-medium text-[#5B0D22] mb-1">Hari</label>
                  <input
                    type="text"
                    value={invitation.dayName}
                    onChange={(e) => updateField('dayName', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5B0D22] mb-1">Tanggal</label>
                  <input
                    type="text"
                    value={invitation.dayNumber}
                    onChange={(e) => updateField('dayNumber', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5B0D22] mb-1">Bulan &amp; Tahun</label>
                  <input
                    type="text"
                    value={invitation.monthYear}
                    onChange={(e) => updateField('monthYear', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#5B0D22] mb-1">Jam Akad</label>
                  <input
                    type="text"
                    value={invitation.akadTime}
                    onChange={(e) => updateField('akadTime', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5B0D22] mb-1">Jam Resepsi</label>
                  <input
                    type="text"
                    value={invitation.resepsiTime}
                    onChange={(e) => updateField('resepsiTime', e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5B0D22] mb-1">Alamat Acara</label>
                <input
                  type="text"
                  value={invitation.venueAddress}
                  onChange={(e) => updateField('venueAddress', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5B0D22] mb-1">
                  Tautan Google Maps (Untuk QR Code)
                </label>
                <input
                  type="url"
                  value={invitation.mapsUrl}
                  onChange={(e) => updateField('mapsUrl', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#C8A054]/40 rounded-xl focus:outline-none focus:border-[#5B0D22]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
