import React, { useEffect, useState } from 'react';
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
    <div className="w-full max-w-xl mx-auto">
      {timeLeft.isPast ? (
        <p className="text-center font-serif text-lg text-[#5B0E33]">
          Alhamdulillah acara telah berlangsung dengan penuh keberkahan.
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-3 sm:gap-5 border-y border-[#5B0E33]/15 py-5">
          {units.map((unit) => (
            <div key={unit.label} className="text-center">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#3A0A14] tabular-nums leading-none">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-1.5 text-xs font-sans text-[#6E1440]/80 tracking-wide">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#5B0E33] border border-[#5B0E33]/30 rounded-md hover:bg-[#F8EAEE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CalendarPlus className="w-4 h-4" />
          Simpan ke Kalender
        </button>
      </div>
    </div>
  );
};
