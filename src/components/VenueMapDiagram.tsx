import React, { useEffect, useState } from 'react';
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
        dark: '#1D060B',
        light: '#FFFFFF',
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
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Scannable QR Code ("Scan Lokasi") */}
        <div className="md:col-span-4 flex flex-col items-center text-center">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-3 bg-white border border-[#5B0E33]/20 rounded-xl shadow-xs hover:border-[#5B0E33]/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B0E33]"
            title="Buka Google Maps"
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR Code Scan Lokasi Google Maps"
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-28 h-28 sm:w-32 sm:h-32 bg-[#F8EAEE] flex items-center justify-center text-xs text-[#5B0E33]">
                QR Lokasi
              </div>
            )}
          </a>
          <p className="mt-3 font-serif text-xl sm:text-2xl text-[#5B0E33] leading-tight">
            Scan
            <br />
            Lokasi
          </p>
          {!compact && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#3A0A14] text-white rounded-md hover:bg-[#5B0E33] transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Buka Maps
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#5B0E33]/30 text-[#5B0E33] rounded-md hover:bg-[#F8EAEE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin Alamat
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right: Geometric Street Map matching the exact reference layout */}
        <div className="md:col-span-8">
          <div className="relative bg-white/60 border border-[#5B0E33]/15 rounded-xl p-3 sm:p-4">
            <svg
              viewBox="0 0 460 280"
              className="w-full h-auto"
              role="img"
              aria-label="Denah lokasi acara di Jl. Raya Desa Kapur Gg. Amanah"
            >
              {/* Main Vertical Road: Jl. Raya Desa Kapur (double maroon lines) */}
              {/* Top vertical segment */}
              <line x1="286" y1="8" x2="286" y2="108" stroke="#540A16" strokeWidth="3.5" />
              <line x1="298" y1="8" x2="298" y2="178" stroke="#540A16" strokeWidth="3.5" />

              {/* Bottom vertical segment */}
              <line x1="286" y1="194" x2="286" y2="274" stroke="#540A16" strokeWidth="3.5" />
              <line x1="298" y1="194" x2="298" y2="274" stroke="#540A16" strokeWidth="3.5" />

              {/* Left Horizontal Branch 1: Komplek Mahkota Gading */}
              <line x1="92" y1="108" x2="286" y2="108" stroke="#540A16" strokeWidth="3.5" />
              <line x1="92" y1="122" x2="286" y2="122" stroke="#540A16" strokeWidth="3.5" />
              <line x1="286" y1="122" x2="286" y2="152" stroke="#540A16" strokeWidth="3.5" />

              {/* Left Horizontal Branch 2: Gg. Amanah */}
              <line x1="92" y1="152" x2="286" y2="152" stroke="#540A16" strokeWidth="3.5" />
              <line x1="92" y1="166" x2="286" y2="166" stroke="#540A16" strokeWidth="3.5" />
              <line x1="286" y1="166" x2="286" y2="194" stroke="#540A16" strokeWidth="3.5" />

              {/* Right Horizontal Branch: Jl. Pemda 2 */}
              <line x1="298" y1="178" x2="452" y2="178" stroke="#540A16" strokeWidth="3.5" />
              <line x1="298" y1="194" x2="452" y2="194" stroke="#540A16" strokeWidth="3.5" />

              {/* Road Labels */}
              <text
                x="306"
                y="45"
                fill="#540A16"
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
                fill="#540A16"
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
                fill="#540A16"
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
                fill="#540A16"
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
                fill="#540A16"
                fontSize="8.5"
                fontWeight="600"
                className="font-sans"
              >
                Jl. Pemda 2
              </text>

              {/* Landmark 1: Masjid Jami'Nuruddinil Islam (Top-Right of intersection) */}
              <g
                transform="translate(332, 92)"
                onClick={() => setActiveLandmark('masjid')}
                className="cursor-pointer"
              >
                <rect x="-4" y="-4" width="110" height="40" rx="6" fill="transparent" />
                {/* Mosque Silhouette Icon */}
                <path
                  d="M12 24 V14 C12 10, 17 7, 17 7 C17 7, 22 10, 22 14 V24 H12 Z"
                  fill="#540A16"
                />
                <rect x="6" y="13" width="3" height="11" fill="#540A16" />
                <circle cx="7.5" cy="11.5" r="1.5" fill="#540A16" />
                <rect x="25" y="13" width="3" height="11" fill="#540A16" />
                <circle cx="26.5" cy="11.5" r="1.5" fill="#540A16" />
                <path d="M17 4 L17 7" stroke="#540A16" strokeWidth="1.3" />
                <text x="34" y="16" fill="#540A16" fontSize="8" fontWeight="600">
                  Masjid
                </text>
                <text x="34" y="25" fill="#540A16" fontSize="7.5" fontWeight="500">
                  Jami&apos;Nuruddinil Islam
                </text>
              </g>

              {/* Landmark 2: TK Qur'an Imam Syafii (Right, above Jl. Pemda 2) */}
              <g
                transform="translate(310, 138)"
                onClick={() => setActiveLandmark('tk')}
                className="cursor-pointer"
              >
                <rect x="-4" y="-2" width="128" height="34" rx="6" fill="transparent" />
                {/* House Icon */}
                <path d="M4 16 L16 6 L28 16 V28 H4 V16 Z" fill="#540A16" />
                <path
                  d="M16 14.5 C14 12.5, 11.5 14, 12 16.5 C12.5 18.5, 16 21, 16 21 C16 21, 19.5 18.5, 20 16.5 C20.5 14, 18 12.5, 16 14.5 Z"
                  fill="#FCF4F6"
                />
                <text x="33" y="23" fill="#540A16" fontSize="8" fontWeight="600">
                  TK Qur&apos;an Imam Syafii
                </text>
              </g>

              {/* Landmark 3: Tempat Resepsi (Bottom-Left of Gg. Amanah) */}
              <g
                transform="translate(76, 174)"
                onClick={() => setActiveLandmark('resepsi')}
                className="cursor-pointer"
              >
                <rect
                  x="-10"
                  y="-4"
                  width="70"
                  height="48"
                  rx="8"
                  fill={activeLandmark === 'resepsi' ? '#F8EAEE' : 'transparent'}
                  stroke={activeLandmark === 'resepsi' ? '#5B0E33' : 'transparent'}
                  strokeWidth="1"
                />
                <path d="M10 15 L24 4 L38 15 V29 H10 V15 Z" fill="#540A16" />
                <path
                  d="M24 13.5 C21.8 11.2, 18.8 12.8, 19.4 15.8 C20 18.2, 24 21.5, 24 21.5 C24 21.5, 28 18.2, 28.6 15.8 C29.2 12.8, 26.2 11.2, 24 13.5 Z"
                  fill="#FCF4F6"
                />
                <text x="24" y="39" textAnchor="middle" fill="#540A16" fontSize="8.5" fontWeight="700">
                  Tempat Resepsi
                </text>
              </g>
            </svg>

            {!compact && activeLandmark && (
              <div className="mt-2 pt-2 border-t border-[#5B0E33]/10 flex items-center gap-2 text-xs text-[#5B0E33]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{landmarkDescriptions[activeLandmark]}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
