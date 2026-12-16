import React, { useEffect, useState } from 'react';
import atlasEntryHero from '../assets/images/atlas_entry_hero_1797182785900.jpg';
import heritageAqsa from '../assets/images/heritage_aqsa_jerusalem_1797182783835.jpg';
import heritageBabylon from '../assets/images/heritage_babylon_ziggurat_1797182787090.jpg';
import heritageAlhambra from '../assets/images/heritage_islamic_alhambra_1797182784981.jpg';
import heritagePetra from '../assets/images/heritage_petra_hegra_1797182785056.jpg';
import heritageGiza from '../assets/images/heritage_pyramids_giza_1797182784734.jpg';
import { OFFICIAL_MEDIA_REGISTRY, OfficialMediaEntry } from '../data/officialMediaRegistry';
import type { UiLanguage } from '../types/atlas';

export type MonumentMotif =
  | 'dome'
  | 'pyramid'
  | 'canyon'
  | 'ziggurat'
  | 'arch'
  | 'colonnade'
  | 'step_pyramid'
  | 'fortress'
  | 'pagoda';

interface HeritageMediaBannerProps {
  siteId: string;
  countryIso2?: string;
  title: string;
  subtitle?: string;
  variant?: 'hero' | 'thumb';
  className?: string;
  uiLang?: UiLanguage;
}

export function resolveOfficialMediaKey(
  siteId: string,
  countryIso2?: string
): string | undefined {
  if (OFFICIAL_MEDIA_REGISTRY[siteId]) {
    return siteId;
  }
  if (countryIso2) {
    const historyKey = `history-${countryIso2}`;
    if (OFFICIAL_MEDIA_REGISTRY[historyKey]) {
      return historyKey;
    }
  }
  if (siteId.startsWith('country-') || siteId.startsWith('heritage-')) {
    const iso = siteId.replace(/^(country-|heritage-)/, '');
    const key = `history-${iso}`;
    if (OFFICIAL_MEDIA_REGISTRY[key]) {
      return key;
    }
  }
  return undefined;
}

export function resolveOfficialMedia(
  siteId: string,
  countryIso2?: string
): OfficialMediaEntry | undefined {
  const key = resolveOfficialMediaKey(siteId, countryIso2);
  return key ? OFFICIAL_MEDIA_REGISTRY[key] : undefined;
}

export function getBundledOfficialPhotoUrl(siteId: string, countryIso2?: string): string | undefined {
  const key = resolveOfficialMediaKey(siteId, countryIso2);
  if (!key) return undefined;
  const safeId = key.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `/media/official/${safeId}.webp`;
}

export function getDirectPhotoUrl(siteId: string, countryIso2?: string): string | undefined {
  return getBundledOfficialPhotoUrl(siteId, countryIso2) || resolveOfficialMedia(siteId, countryIso2)?.imageUrl;
}

export function getLocalOfflinePhoto(siteId: string, countryIso2?: string): string {
  const key = `${siteId}:${countryIso2 || ''}`.toLowerCase();
  if (
    key.includes('aqsa') ||
    key.includes('jerusalem') ||
    key.includes('cal-') ||
    key.includes('ottoman') ||
    key.includes(':ps') ||
    key.includes(':sy')
  ) {
    return heritageAqsa;
  }
  if (
    key.includes('giza') ||
    key.includes('karnak') ||
    key.includes('meroe') ||
    key.includes('egypt') ||
    key.includes(':eg') ||
    key.includes(':sd')
  ) {
    return heritageGiza;
  }
  if (
    key.includes('babylon') ||
    key.includes('ur') ||
    key.includes('mesopotamia') ||
    key.includes('sumer') ||
    key.includes('assyria') ||
    key.includes('abbasid') ||
    key.includes(':iq')
  ) {
    return heritageBabylon;
  }
  if (
    key.includes('petra') ||
    key.includes('hegra') ||
    key.includes('alula') ||
    key.includes('diriyah') ||
    key.includes('nabat') ||
    key.includes(':jo') ||
    key.includes(':sa') ||
    key.includes(':om') ||
    key.includes(':ye')
  ) {
    return heritagePetra;
  }
  if (
    key.includes('andalus') ||
    key.includes('umayyad') ||
    key.includes('fatimid') ||
    key.includes('mamluk') ||
    key.includes('morocco') ||
    key.includes(':ma') ||
    key.includes(':es') ||
    key.includes(':tn') ||
    key.includes(':dz')
  ) {
    return heritageAlhambra;
  }
  return atlasEntryHero;
}

export function getLocalDocumentaryVideoUrl(siteId: string, countryIso2?: string): string {
  const key = `${siteId}:${countryIso2 || ''}`.toLowerCase();
  if (
    key.includes('aqsa') ||
    key.includes('jerusalem') ||
    key.includes('cal-') ||
    key.includes('ottoman') ||
    key.includes(':ps') ||
    key.includes(':sy')
  ) {
    return '/media/videos/doc-aqsa.mp4';
  }
  if (
    key.includes('giza') ||
    key.includes('karnak') ||
    key.includes('meroe') ||
    key.includes('egypt') ||
    key.includes(':eg') ||
    key.includes(':sd')
  ) {
    return '/media/videos/doc-giza.mp4';
  }
  if (
    key.includes('babylon') ||
    key.includes('ur') ||
    key.includes('mesopotamia') ||
    key.includes('sumer') ||
    key.includes('assyria') ||
    key.includes('abbasid') ||
    key.includes(':iq')
  ) {
    return '/media/videos/doc-babylon.mp4';
  }
  if (
    key.includes('petra') ||
    key.includes('hegra') ||
    key.includes('alula') ||
    key.includes('diriyah') ||
    key.includes('nabat') ||
    key.includes(':jo') ||
    key.includes(':sa') ||
    key.includes(':om') ||
    key.includes(':ye')
  ) {
    return '/media/videos/doc-petra.mp4';
  }
  if (
    key.includes('andalus') ||
    key.includes('umayyad') ||
    key.includes('fatimid') ||
    key.includes('mamluk') ||
    key.includes('morocco') ||
    key.includes(':ma') ||
    key.includes(':es') ||
    key.includes(':tn') ||
    key.includes(':dz')
  ) {
    return '/media/videos/doc-alhambra.mp4';
  }
  return '/media/videos/doc-atlas.mp4';
}

export const ENTRY_HERO_IMAGE = atlasEntryHero;

function resolveMotif(siteId: string, countryIso2?: string): MonumentMotif {
  if (siteId.includes('giza') || siteId.includes('karnak') || siteId.includes('meroe') || countryIso2 === 'eg') {
    return 'pyramid';
  }
  if (siteId.includes('chichen') || siteId.includes('tikal') || siteId.includes('machu') || siteId.includes('tiwanaku') || siteId.includes('caral') || siteId.includes('maya')) {
    return 'step_pyramid';
  }
  if (siteId.includes('colosseum') || siteId.includes('acropolis') || siteId.includes('pompeii') || siteId.includes('carthage') || siteId.includes('leptis') || siteId.includes('timgad') || siteId.includes('volubilis') || siteId.includes('trier') || siteId.includes('emp-roman') || siteId.includes('civ-greece')) {
    return 'colonnade';
  }
  if (siteId.includes('great-wall') || siteId.includes('kyoto') || siteId.includes('gyeongju') || siteId.includes('angkor') || siteId.includes('borobudur') || siteId.includes('bagan') || siteId.includes('china')) {
    return 'pagoda';
  }
  if (siteId.includes('kremlin') || siteId.includes('zimbabwe') || siteId.includes('stonehenge') || siteId.includes('mont-saint') || siteId.includes('kilwa') || siteId.includes('sigiriya')) {
    return 'fortress';
  }
  if (siteId.includes('aqsa') || siteId.includes('cal-')) {
    return 'dome';
  }
  return 'arch';
}

const MOTIF_PALETTE: Record<MonumentMotif, { from: string; to: string; accent: string }> = {
  dome: { from: '#0f172a', to: '#1e293b', accent: '#f59e0b' },
  pyramid: { from: '#291d0e', to: '#4a2f12', accent: '#fbbf24' },
  canyon: { from: '#2b1412', to: '#4c1d18', accent: '#fb7185' },
  ziggurat: { from: '#1c1917', to: '#3f2e21', accent: '#d97706' },
  arch: { from: '#0b252c', to: '#134e4a', accent: '#2dd4bf' },
  colonnade: { from: '#1e293b', to: '#334155', accent: '#cbd5e1' },
  step_pyramid: { from: '#062c22', to: '#064e3b', accent: '#34d399' },
  fortress: { from: '#1e1b2e', to: '#312e4a', accent: '#a78bfa' },
  pagoda: { from: '#27121b', to: '#4a1d2e', accent: '#f43f5e' },
};

const MotifSvg: React.FC<{ motif: MonumentMotif; accent: string }> = ({ motif, accent }) => {
  switch (motif) {
    case 'pyramid':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMax slice">
          <circle cx="250" cy="36" r="18" fill={accent} fillOpacity="0.35" />
          <polygon points="30,130 115,38 200,130" fill={accent} fillOpacity="0.28" stroke={accent} strokeOpacity="0.6" strokeWidth="1.2" />
          <polygon points="115,38 200,130 140,130" fill="#000" fillOpacity="0.22" />
          <polygon points="150,130 220,56 290,130" fill={accent} fillOpacity="0.22" stroke={accent} strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="0" y1="130" x2="320" y2="130" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
        </svg>
      );
    case 'colonnade':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMax slice">
          <polygon points="48,44 160,18 272,44" fill={accent} fillOpacity="0.25" stroke={accent} strokeOpacity="0.6" strokeWidth="1.4" />
          <rect x="54" y="44" width="212" height="8" fill={accent} fillOpacity="0.32" />
          {[68, 102, 136, 170, 204, 238].map((x) => (
            <rect key={x} x={x} y="52" width="12" height="72" fill={accent} fillOpacity="0.24" stroke={accent} strokeOpacity="0.45" strokeWidth="1" />
          ))}
          <rect x="44" y="124" width="232" height="10" fill={accent} fillOpacity="0.35" />
        </svg>
      );
    case 'step_pyramid':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMax slice">
          <rect x="46" y="112" width="228" height="20" fill={accent} fillOpacity="0.22" stroke={accent} strokeOpacity="0.5" />
          <rect x="70" y="92" width="180" height="20" fill={accent} fillOpacity="0.26" stroke={accent} strokeOpacity="0.5" />
          <rect x="94" y="72" width="132" height="20" fill={accent} fillOpacity="0.3" stroke={accent} strokeOpacity="0.55" />
          <rect x="118" y="52" width="84" height="20" fill={accent} fillOpacity="0.34" stroke={accent} strokeOpacity="0.6" />
          <rect x="140" y="34" width="40" height="18" fill={accent} fillOpacity="0.42" stroke={accent} strokeOpacity="0.7" />
        </svg>
      );
    case 'pagoda':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMax slice">
          <circle cx="245" cy="40" r="20" fill={accent} fillOpacity="0.25" />
          <path d="M84,114 Q160,96 236,114 L222,126 L98,126 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeOpacity="0.6" />
          <path d="M100,86 Q160,70 220,86 L208,98 L112,98 Z" fill={accent} fillOpacity="0.32" stroke={accent} strokeOpacity="0.6" />
          <path d="M118,58 Q160,44 202,58 L192,70 L128,70 Z" fill={accent} fillOpacity="0.36" stroke={accent} strokeOpacity="0.65" />
          <line x1="160" y1="22" x2="160" y2="50" stroke={accent} strokeWidth="2" />
        </svg>
      );
    case 'fortress':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMax slice">
          <rect x="52" y="64" width="216" height="68" fill={accent} fillOpacity="0.2" stroke={accent} strokeOpacity="0.5" />
          <rect x="44" y="46" width="38" height="86" fill={accent} fillOpacity="0.28" stroke={accent} strokeOpacity="0.6" />
          <rect x="238" y="46" width="38" height="86" fill={accent} fillOpacity="0.28" stroke={accent} strokeOpacity="0.6" />
          <path d="M140,132 L140,94 A20,20 0 0 1 180,94 L180,132 Z" fill="#000" fillOpacity="0.35" stroke={accent} strokeOpacity="0.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full opacity-90" preserveAspectRatio="xMidYMax slice">
          <path d="M110,72 A50,50 0 0 1 210,72 Z" fill={accent} fillOpacity="0.32" stroke={accent} strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="86" y="72" width="148" height="58" fill={accent} fillOpacity="0.22" stroke={accent} strokeOpacity="0.5" />
          <rect x="56" y="42" width="14" height="88" fill={accent} fillOpacity="0.3" />
          <polygon points="56,42 63,24 70,42" fill={accent} fillOpacity="0.5" />
          <rect x="250" y="42" width="14" height="88" fill={accent} fillOpacity="0.3" />
          <polygon points="250,42 257,24 264,42" fill={accent} fillOpacity="0.5" />
        </svg>
      );
  }
};

export const HeritageMediaBanner: React.FC<HeritageMediaBannerProps> = ({
  siteId,
  countryIso2,
  title,
  subtitle,
  variant = 'hero',
  className = '',
  uiLang,
}) => {
  // Stage 0 = local bundled /media/official/*.webp, 1 = remote Wikimedia, 2 = local heritage hero, 3 = SVG motif
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  const media = resolveOfficialMedia(siteId, countryIso2);
  const bundledUrl = getBundledOfficialPhotoUrl(siteId, countryIso2);
  const remoteUrl = media?.imageUrl;
  const localPhoto = getLocalOfflinePhoto(siteId, countryIso2);

  useEffect(() => {
    setStage(bundledUrl ? 0 : remoteUrl ? 1 : 2);
  }, [siteId, countryIso2, bundledUrl, remoteUrl]);

  useEffect(() => {
    const onOnline = () => {
      setStage((prev) => (prev >= 2 && bundledUrl ? 0 : prev >= 2 && remoteUrl ? 1 : prev));
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [bundledUrl, remoteUrl]);

  const motif = resolveMotif(siteId, countryIso2);
  const palette = MOTIF_PALETTE[motif];
  const resolvedLang: UiLanguage =
    uiLang || (typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'ar');

  const activeSrc =
    stage === 0 ? bundledUrl : stage === 1 ? remoteUrl : stage === 2 ? localPhoto : undefined;

  const handleImgError = () => {
    setStage((prev) => {
      if (prev === 0) return remoteUrl ? 1 : 2;
      if (prev === 1) return 2;
      return 3;
    });
  };

  if (variant === 'thumb') {
    return (
      <div
        className={`w-16 h-12 rounded-xl overflow-hidden shrink-0 border relative ${className}`}
        style={{
          borderColor: 'var(--ui-border)',
          background: `linear-gradient(135deg, ${palette.from}, ${palette.to})`,
        }}
      >
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={handleImgError}
            className="w-full h-full object-cover"
          />
        ) : (
          <MotifSvg motif={motif} accent={palette.accent} />
        )}
      </div>
    );
  }

  return (
    <figure
      className={`w-full rounded-2xl overflow-hidden border relative ${className}`}
      style={{
        borderColor: 'var(--ui-border)',
        background: `linear-gradient(145deg, ${palette.from}, ${palette.to})`,
      }}
    >
      <div className="aspect-[16/9] w-full relative overflow-hidden">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={handleImgError}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-end">
            <MotifSvg motif={motif} accent={palette.accent} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
        <figcaption className="absolute inset-x-0 bottom-0 p-3.5 text-white">
          <div className="text-sm font-bold leading-snug line-clamp-1">{title}</div>
          {subtitle && (
            <div className="text-[11px] text-white/80 mt-0.5 line-clamp-1">{subtitle}</div>
          )}
          {media && stage <= 1 && (
            <div className="text-[10px] text-white/70 mt-1 line-clamp-1">
              {resolvedLang === 'ar'
                ? `المصدر الرسمي: ويكيميديا كومنز · ${media.wikiTitle}`
                : `Official Source: Wikimedia Commons · ${media.wikiTitle}`}
            </div>
          )}
        </figcaption>
      </div>
    </figure>
  );
};
