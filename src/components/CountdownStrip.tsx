import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus } from 'lucide-react';
import { InvitationData } from '../types/invitation';

interface CountdownStripProps {
  invitation: InvitationData;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export const CountdownStrip: React.FC<CountdownStripProps> = ({ invitation }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(invitation.isoDateTime)
  );

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(invitation.isoDateTime));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(invitation.isoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [invitation.isoDateTime]);

  const handleDownloadIcs = () => {
    const start = new Date(invitation.isoDateTime);
    const validStart = Number.isNaN(start.getTime()) ? new Date('2027-01-03T07:30:00+07:00') : start;
    const end = new Date(validStart.getTime() + 6 * 60 * 60 * 1000);

    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Undangan Digital//ID',
      'BEGIN:VEVENT',
      `DTSTART:${fmt(validStart)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Pernikahan ${invitation.brideName} & ${invitation.groomName}`,
      `DESCRIPTION:Akad Nikah (${invitation.akadTime}) & Resepsi (${invitation.resepsiTime}). ${invitation.venueLabel}.`,
      `LOCATION:${invitation.venueAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'undangan-pernikahan.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      {timeLeft.isPast ? (
        <p className="text-center font-serif text-lg text-[#5B0D22]">
          Alhamdulillah acara telah berlangsung dengan penuh keberkahan.
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {units.map((unit) => {
            const formatted = String(unit.value).padStart(2, '0');
            return (
              <div
                key={unit.label}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#5B0D22] to-[#2B050F] border border-[#C8A054]/45 py-3 px-1.5 text-center shadow-md"
              >
                <div className="h-9 sm:h-11 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={formatted}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5E5BD] tabular-nums leading-none block"
                    >
                      {formatted}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="mt-1 text-[10px] sm:text-xs font-sans uppercase tracking-wider text-[#DEC07C]/85">
                  {unit.label}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-5 flex justify-center">
        <motion.button
          type="button"
          onClick={handleDownloadIcs}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-medium text-[#3D0814] bg-[#FAF2EA] border border-[#C8A054]/60 rounded-full hover:bg-[#F3E1B6]/35 transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CalendarPlus className="w-4 h-4 text-[#9E7834]" />
          Simpan ke Kalender
        </motion.button>
      </div>
    </div>
  );
};
