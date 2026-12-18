import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import QRCode from 'qrcode';
import { Copy, Check, ExternalLink, MapPin } from 'lucide-react';

interface VenueMapDiagramProps {
  address: string;
  mapsUrl: string;
  compact?: boolean;
}

type LandmarkId = 'resepsi' | 'masjid' | 'tk' | null;

export const VenueMapDiagram: React.FC<VenueMapDiagramProps> = ({
  address,
  mapsUrl,
  compact = false,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [activeLandmark, setActiveLandmark] = useState<LandmarkId>('resepsi');

  useEffect(() => {
    let isMounted = true;
    QRCode.toDataURL(mapsUrl || 'https://maps.google.com', {
      width: 220,
      margin: 1,
      color: {
        dark: '#3D0814',
        light: '#FFFDF9',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (isMounted) setQrDataUrl(url);
      })
      .catch(() => {
        // Fallback handled gracefully by container
      });
    return () => {
      isMounted = false;
    };
  }, [mapsUrl]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const landmarkDescriptions: Record<Exclude<LandmarkId, null>, string> = {
    resepsi: 'Lokasi Acara — Kediaman Mempelai Wanita (masuk melalui Gg. Amanah)',
    masjid: "Masjid Jami' Nuruddinil Islam — Patokan di sisi kanan Jl. Raya Desa Kapur",
    tk: "TK Qur'an Imam Syafii — Dekat pertigaan Jl. Pemda 2",
  };

  return (
    <div className="w-full">
      <div className={compact ? 'grid grid-cols-12 gap-3 items-center' : 'flex flex-col gap-5'}>
        {/* Street Map Diagram */}
        <div className={compact ? 'col-span-8 order-2' : 'w-full'}>
          <div className="relative bg-[#FFFDF9] border border-[#C8A054]/45 rounded-2xl p-2.5 sm:p-4 shadow-sm">
            <svg
              viewBox="0 0 460 280"
              className="w-full h-auto"
              role="img"
              aria-label="Denah lokasi acara di Jl. Raya Desa Kapur Gg. Amanah"
            >
              {/* Main Vertical Road: Jl. Raya Desa Kapur */}
<<<<<<< HEAD
              <line x1="286" y1="8" x2="286" y2="108" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="298" y1="8" x2="298" y2="178" stroke="#5B0D22" strokeWidth="3.5" />

              <line x1="286" y1="194" x2="286" y2="274" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="298" y1="194" x2="298" y2="274" stroke="#5B0D22" strokeWidth="3.5" />

              {/* Left Horizontal Branch 1: Komplek Mahkota Gading */}
              <line x1="92" y1="108" x2="286" y2="108" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="92" y1="122" x2="286" y2="122" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="286" y1="122" x2="286" y2="152" stroke="#5B0D22" strokeWidth="3.5" />

              {/* Left Horizontal Branch 2: Gg. Amanah */}
              <line x1="92" y1="152" x2="286" y2="152" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="92" y1="166" x2="286" y2="166" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="286" y1="166" x2="286" y2="194" stroke="#5B0D22" strokeWidth="3.5" />

              {/* Right Horizontal Branch: Jl. Pemda 2 */}
              <line x1="298" y1="178" x2="452" y2="178" stroke="#5B0D22" strokeWidth="3.5" />
              <line x1="298" y1="194" x2="452" y2="194" stroke="#5B0D22" strokeWidth="3.5" />
=======
              <motion.line
                x1="286" y1="8" x2="286" y2="108" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <motion.line
                x1="298" y1="8" x2="298" y2="178" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.85, ease: 'easeOut' }}
              />

              <motion.line
                x1="286" y1="194" x2="286" y2="274" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              />
              <motion.line
                x1="298" y1="194" x2="298" y2="274" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              />

              {/* Left Horizontal Branch 1: Komplek Mahkota Gading */}
              <motion.line
                x1="92" y1="108" x2="286" y2="108" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
              />
              <motion.line
                x1="92" y1="122" x2="286" y2="122" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
              />
              <line x1="286" y1="122" x2="286" y2="152" stroke="#5B0D22" strokeWidth="3.5" />

              {/* Left Horizontal Branch 2: Gg. Amanah */}
              <motion.line
                x1="92" y1="152" x2="286" y2="152" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
              />
              <motion.line
                x1="92" y1="166" x2="286" y2="166" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
              />
              <line x1="286" y1="166" x2="286" y2="194" stroke="#5B0D22" strokeWidth="3.5" />

              {/* Right Horizontal Branch: Jl. Pemda 2 */}
              <motion.line
                x1="298" y1="178" x2="452" y2="178" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              />
              <motion.line
                x1="298" y1="194" x2="452" y2="194" stroke="#5B0D22" strokeWidth="3.5"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              />
>>>>>>> 680160253e6b655d7e5eb69b9c2f8671eb06aeec

              {/* Road Labels */}
              <text
                x="306"
                y="45"
                fill="#5B0D22"
                fontSize="8.5"
                fontWeight="600"
                transform="rotate(90 306 45)"
                className="font-sans"
              >
                Jl. Raya Desa Kapur
              </text>
              <text
                x="306"
                y="214"
                fill="#5B0D22"
                fontSize="8.5"
                fontWeight="600"
                transform="rotate(90 306 214)"
                className="font-sans"
              >
                Jl. Raya Desa Kapur
              </text>
              <text
                x="189"
                y="117.5"
                textAnchor="middle"
                fill="#5B0D22"
                fontSize="8.5"
                fontWeight="600"
                className="font-sans"
              >
                Komplek Mahkota Gading
              </text>
              <text
                x="189"
                y="161.5"
                textAnchor="middle"
                fill="#5B0D22"
                fontSize="8.5"
                fontWeight="600"
                className="font-sans"
              >
                Gg. Amanah
              </text>
              <text
                x="375"
                y="189"
                textAnchor="middle"
                fill="#5B0D22"
                fontSize="8.5"
                fontWeight="600"
                className="font-sans"
              >
                Jl. Pemda 2
              </text>

              {/* Landmark 1: Masjid Jami'Nuruddinil Islam */}
              <g
                transform="translate(332, 92)"
                onClick={() => setActiveLandmark('masjid')}
                className="cursor-pointer"
              >
                <rect
                  x="-4"
                  y="-4"
                  width="112"
                  height="40"
                  rx="6"
                  fill={activeLandmark === 'masjid' ? '#F8EFE7' : 'transparent'}
                  stroke={activeLandmark === 'masjid' ? '#C8A054' : 'transparent'}
                  strokeWidth="1"
                />
                <path
                  d="M12 24 V14 C12 10, 17 7, 17 7 C17 7, 22 10, 22 14 V24 H12 Z"
                  fill="#5B0D22"
                />
                <rect x="6" y="13" width="3" height="11" fill="#5B0D22" />
                <circle cx="7.5" cy="11.5" r="1.5" fill="#5B0D22" />
                <rect x="25" y="13" width="3" height="11" fill="#5B0D22" />
                <circle cx="26.5" cy="11.5" r="1.5" fill="#5B0D22" />
                <path d="M17 4 L17 7" stroke="#5B0D22" strokeWidth="1.3" />
                <text x="34" y="16" fill="#5B0D22" fontSize="8" fontWeight="600">
                  Masjid
                </text>
                <text x="34" y="25" fill="#5B0D22" fontSize="7.5" fontWeight="500">
                  Jami&apos;Nuruddinil Islam
                </text>
              </g>

              {/* Landmark 2: TK Qur'an Imam Syafii */}
              <g
                transform="translate(310, 138)"
                onClick={() => setActiveLandmark('tk')}
                className="cursor-pointer"
              >
                <rect
                  x="-4"
                  y="-2"
                  width="132"
                  height="34"
                  rx="6"
                  fill={activeLandmark === 'tk' ? '#F8EFE7' : 'transparent'}
                  stroke={activeLandmark === 'tk' ? '#C8A054' : 'transparent'}
                  strokeWidth="1"
                />
                <path d="M4 16 L16 6 L28 16 V28 H4 V16 Z" fill="#5B0D22" />
                <path
                  d="M16 14.5 C14 12.5, 11.5 14, 12 16.5 C12.5 18.5, 16 21, 16 21 C16 21, 19.5 18.5, 20 16.5 C20.5 14, 18 12.5, 16 14.5 Z"
                  fill="#FFFDF9"
                />
                <text x="33" y="23" fill="#5B0D22" fontSize="8" fontWeight="600">
                  TK Qur&apos;an Imam Syafii
                </text>
              </g>

              {/* Landmark 3: Tempat Resepsi */}
              <g
                transform="translate(76, 174)"
                onClick={() => setActiveLandmark('resepsi')}
                className="cursor-pointer"
              >
                {/* Pulsing Gold Beacon Ring */}
                <motion.circle
                  cx="24"
                  cy="17"
                  r="18"
                  fill="none"
                  stroke="#C8A054"
                  strokeWidth="1.6"
                  animate={{ scale: [0.85, 1.45, 0.85], opacity: [0.75, 0, 0.75] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '24px 17px' }}
                />
                <rect
                  x="-10"
                  y="-4"
                  width="74"
                  height="48"
                  rx="8"
                  fill={activeLandmark === 'resepsi' ? '#F8EFE7' : 'transparent'}
                  stroke={activeLandmark === 'resepsi' ? '#C8A054' : 'transparent'}
                  strokeWidth="1.2"
                />
                <path d="M10 15 L24 4 L38 15 V29 H10 V15 Z" fill="#5B0D22" />
                <path
                  d="M24 13.5 C21.8 11.2, 18.8 12.8, 19.4 15.8 C20 18.2, 24 21.5, 24 21.5 C24 21.5, 28 18.2, 28.6 15.8 C29.2 12.8, 26.2 11.2, 24 13.5 Z"
                  fill="#F3E1B6"
                />
                <text x="24" y="39" textAnchor="middle" fill="#3D0814" fontSize="8.5" fontWeight="700">
                  Tempat Resepsi
                </text>
              </g>
            </svg>

            {!compact && activeLandmark && (
              <motion.div
                key={activeLandmark}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 pt-2.5 border-t border-[#C8A054]/30 flex items-start gap-2 text-xs text-[#3D0814]"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#9E7834]" />
                <span>{landmarkDescriptions[activeLandmark]}</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Scannable QR Code & Quick Actions */}
        <div
          className={
            compact
              ? 'col-span-4 order-1 flex flex-col items-center text-center'
              : 'flex flex-col sm:flex-row items-center justify-center gap-5 bg-[#FAF2EA]/80 border border-[#C8A054]/40 rounded-2xl p-4'
          }
        >
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-2.5 bg-[#FFFDF9] border border-[#C8A054]/55 rounded-xl shadow-xs hover:border-[#5B0D22] transition-colors shrink-0"
            title="Buka Google Maps"
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR Code Scan Lokasi Google Maps"
                className={compact ? 'w-20 h-20 object-contain' : 'w-24 h-24 object-contain'}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-24 h-24 bg-[#F8EFE7] flex items-center justify-center text-xs text-[#5B0D22]">
                QR Lokasi
              </div>
            )}
          </a>

          <div className={compact ? 'mt-2 text-center' : 'text-center sm:text-left space-y-2.5'}>
            <div>
              <p className={compact ? 'font-serif text-base text-[#5B0D22] leading-tight' : 'font-serif text-xl text-[#3D0814] font-semibold'}>
                {compact ? (
                  <>
                    Scan
                    <br />
                    Lokasi
                  </>
                ) : (
                  'Scan Lokasi Google Maps'
                )}
              </p>
              {!compact && (
                <p className="text-xs text-[#5A1A29]/80 mt-0.5">
                  {address}
                </p>
              )}
            </div>

            {!compact && (
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium bg-gradient-to-r from-[#5B0D22] to-[#3D0814] text-[#FDF9F5] border border-[#C8A054]/40 rounded-full hover:brightness-110 transition-all whitespace-nowrap shrink-0 shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#F3E1B6]" />
                  Buka Google Maps
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#FFFDF9] border border-[#C8A054]/55 text-[#3D0814] rounded-full hover:bg-[#F3E1B6]/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9E7834]" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#9E7834]" />
                      Salin Alamat
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
