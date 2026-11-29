import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  LocateFixed,
  MapPin,
  Navigation,
  RotateCcw,
} from 'lucide-react';
import { AtlasPreferences, CountryRecord } from '../types/atlas';
import { COUNTRIES_DATA } from '../data/atlasData';

interface CompassViewProps {
  preferences: AtlasPreferences;
  onBack: () => void;
}

const MECCA_COORDS = { lat: 21.4225, lng: 39.8262 };

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function calculateBearing(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const dLambda = toRad(lng2 - lng1);
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const theta = Math.atan2(y, x);
  return (toDeg(theta) + 360) % 360;
}

function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function normalizeHeading(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function getCardinalLabel(deg: number, isAr: boolean): string {
  const idx = Math.round(normalizeHeading(deg) / 45) % 8;
  const ar = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
  const en = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];
  return isAr ? ar[idx] : en[idx];
}

export const CompassView: React.FC<CompassViewProps> = ({ preferences, onBack }) => {
  const uiLang = preferences.uiLanguage;
  const isAr = uiLang === 'ar';
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  const [heading, setHeading] = useState<number>(0);
  const [sensorActive, setSensorActive] = useState<boolean>(false);
  const [needsPermission, setNeedsPermission] = useState<boolean>(false);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number }>({
    lat: 36.7538,
    lng: 3.0588,
  });
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [targetIso2, setTargetIso2] = useState<string>('qibla');
  const smoothHeadingRef = useRef<number>(0);

  const sortedCountries = useMemo(
    () =>
      [...COUNTRIES_DATA]
        .filter((c) => !c.isTerritory)
        .sort((a, b) => (a.names[uiLang] || a.name).localeCompare(b.names[uiLang] || b.name, uiLang)),
    [uiLang]
  );

  const selectedTargetCountry: CountryRecord | null = useMemo(
    () => (targetIso2 === 'qibla' ? null : COUNTRIES_DATA.find((c) => c.iso2 === targetIso2) || null),
    [targetIso2]
  );

  const targetCoords = useMemo(
    () =>
      selectedTargetCountry
        ? { lat: selectedTargetCountry.lat, lng: selectedTargetCountry.lng }
        : MECCA_COORDS,
    [selectedTargetCountry]
  );

  const targetBearing = useMemo(
    () => calculateBearing(userCoords.lat, userCoords.lng, targetCoords.lat, targetCoords.lng),
    [userCoords, targetCoords]
  );

  const targetDistanceKm = useMemo(
    () => calculateDistanceKm(userCoords.lat, userCoords.lng, targetCoords.lat, targetCoords.lng),
    [userCoords, targetCoords]
  );

  useEffect(() => {
    const devOrient = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (devOrient && typeof devOrient.requestPermission === 'function') {
      setNeedsPermission(true);
    }

    const handleOrientation = (ev: DeviceOrientationEvent) => {
      const e = ev as DeviceOrientationEvent & { webkitCompassHeading?: number };
      let raw: number | null = null;
      if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
        raw = e.webkitCompassHeading;
      } else if (typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
        raw = 360 - e.alpha;
      }
      if (raw === null) return;

      const target = normalizeHeading(raw);
      let diff = target - smoothHeadingRef.current;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      smoothHeadingRef.current = normalizeHeading(smoothHeadingRef.current + diff * 0.35);

      setSensorActive(true);
      setHeading(Math.round(smoothHeadingRef.current));
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation as EventListener, true);
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation as EventListener, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, []);

  const handleRequestSensorPermission = async () => {
    const devOrient = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (devOrient && typeof devOrient.requestPermission === 'function') {
      try {
        const res = await devOrient.requestPermission();
        if (res === 'granted') {
          setNeedsPermission(false);
        }
      } catch {
        // Ignore permission errors
      }
    }
  };

  const handleLocateGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus(isAr ? 'تحديد الموقع غير مدعوم على هذا الجهاز' : 'Geolocation is unsupported');
      return;
    }
    setGpsStatus(isAr ? 'جارٍ تحديد موقعك...' : 'Acquiring GPS...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsStatus(
          isAr
            ? `تم التحديث: ${pos.coords.latitude.toFixed(2)}°، ${pos.coords.longitude.toFixed(2)}°`
            : `Updated: ${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`
        );
        setTimeout(() => setGpsStatus(null), 4000);
      },
      () => {
        setGpsStatus(
          isAr ? 'تعذر الوصول إلى GPS — يمكنك اختيار موقعك يدوياً' : 'GPS unavailable — select location manually'
        );
        setTimeout(() => setGpsStatus(null), 4000);
      },
      { timeout: 8000 }
    );
  };

  const relativeTargetAngle = normalizeHeading(targetBearing - heading);
  const isAligned = relativeTargetAngle <= 6 || relativeTargetAngle >= 354;

  const ticks = useMemo(() => {
    const items: { deg: number; major: boolean; medium: boolean }[] = [];
    for (let deg = 0; deg < 360; deg += 5) {
      items.push({
        deg,
        major: deg % 30 === 0,
        medium: deg % 15 === 0 && deg % 30 !== 0,
      });
    }
    return items;
  }, []);

  const targetName = selectedTargetCountry
    ? selectedTargetCountry.names[uiLang] || selectedTargetCountry.name
    : isAr
      ? 'القبلة (مكة المكرمة)'
      : 'Qibla (Mecca)';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="flex flex-col h-full"
      style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)' }}
    >
      <header
        className="h-14 px-2 border-b flex items-center justify-between shrink-0"
        style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
      >
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:opacity-80"
            aria-label="Back"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold tracking-tight truncate px-1">
            {isAr ? 'البوصلة واتجاه القبلة' : 'Compass & Qibla'}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLocateGps}
          className="min-h-[38px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-85"
          style={{
            backgroundColor: 'var(--ui-surface-2)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-accent)',
          }}
        >
          <LocateFixed className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'موقعي' : 'My GPS'}</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {needsPermission && (
          <button
            type="button"
            onClick={handleRequestSensorPermission}
            className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
            style={{
              backgroundColor: 'var(--ui-accent)',
              color: 'var(--ui-accent-contrast)',
            }}
          >
            <Compass className="w-4 h-4" />
            <span>{isAr ? 'تفعيل مستشعر البوصلة' : 'Enable Compass Sensor'}</span>
          </button>
        )}

        {gpsStatus && (
          <div
            className="px-3.5 py-2 rounded-xl border text-xs font-medium text-center"
            style={{
              backgroundColor: 'var(--ui-surface)',
              borderColor: 'var(--ui-accent)',
              color: 'var(--ui-text)',
            }}
          >
            {gpsStatus}
          </div>
        )}

        {/* Compass Dial Card */}
        <section
          className="rounded-2xl border p-4 flex flex-col items-center space-y-3"
          style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
        >
          <div className="text-center space-y-0.5">
            <div className="text-3xl font-bold font-mono tabular-nums" dir="ltr">
              {String(Math.round(heading)).padStart(3, '0')}°
            </div>
            <div className="text-sm font-semibold" style={{ color: 'var(--ui-accent)' }}>
              {getCardinalLabel(heading, isAr)}
            </div>
          </div>

          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* Fixed Top Lubber Marker */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-4 rounded-full z-10"
              style={{ backgroundColor: '#ef4444' }}
            />

            <svg viewBox="0 0 300 300" className="w-full h-full">
              <defs>
                <radialGradient id="compassFace" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#132238" />
                  <stop offset="85%" stopColor="#0b1526" />
                  <stop offset="100%" stopColor="#070e1a" />
                </radialGradient>
              </defs>

              <circle
                cx="150"
                cy="150"
                r="138"
                fill="url(#compassFace)"
                stroke={isAligned ? '#10b981' : '#334155'}
                strokeWidth="3"
              />
              <circle cx="150" cy="150" r="102" fill="none" stroke="#1e293b" strokeWidth="1.5" />

              {/* Rotating Dial */}
              <g
                transform={`rotate(${-heading} 150 150)`}
                style={{ transition: sensorActive ? 'transform 120ms linear' : 'transform 200ms ease-out' }}
              >
                {ticks.map((tk) => {
                  const len = tk.major ? 12 : tk.medium ? 8 : 5;
                  const r1 = 132;
                  const r2 = r1 - len;
                  const rad = toRad(tk.deg - 90);
                  const x1 = 150 + r1 * Math.cos(rad);
                  const y1 = 150 + r1 * Math.sin(rad);
                  const x2 = 150 + r2 * Math.cos(rad);
                  const y2 = 150 + r2 * Math.sin(rad);
                  return (
                    <line
                      key={tk.deg}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={tk.deg === 0 ? '#ef4444' : tk.major ? '#cbd5e1' : '#475569'}
                      strokeWidth={tk.major ? 2.2 : 1.1}
                    />
                  );
                })}

                {/* Cardinal Labels */}
                <text x="150" y="38" textAnchor="middle" fill="#ef4444" fontSize="16" fontWeight="800">
                  {isAr ? 'ش' : 'N'}
                </text>
                <text x="262" y="155" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">
                  {isAr ? 'ق' : 'E'}
                </text>
                <text x="150" y="272" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">
                  {isAr ? 'ج' : 'S'}
                </text>
                <text x="38" y="155" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">
                  {isAr ? 'غ' : 'W'}
                </text>

                {/* True North Needle */}
                <polygon points="150,54 160,150 150,140" fill="#ef4444" />
                <polygon points="150,54 140,150 150,140" fill="#b91c1c" />
                <polygon points="150,246 160,150 150,160" fill="#94a3b8" />
                <polygon points="150,246 140,150 150,160" fill="#475569" />

                {/* Qibla / Target Pointer */}
                <g transform={`rotate(${targetBearing} 150 150)`}>
                  <line
                    x1="150"
                    y1="150"
                    x2="150"
                    y2="34"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <polygon points="150,18 158,36 142,36" fill="#fbbf24" stroke="#070e1a" strokeWidth="1.5" />
                </g>
              </g>

              <circle cx="150" cy="150" r="10" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
            </svg>
          </div>

          {/* Target Bearing Readout */}
          <div
            className="w-full rounded-xl border p-3 flex items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--ui-surface-2)',
              borderColor: isAligned ? '#10b981' : 'var(--ui-border)',
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Navigation className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{targetName}</div>
                <div className="text-[11px]" style={{ color: 'var(--ui-muted)' }}>
                  {isAligned
                    ? isAr
                      ? 'الاتجاه متطابق تماماً'
                      : 'Aligned directly with target'
                    : isAr
                      ? `الزاوية: ${Math.round(targetBearing)}° · المسافة: ${Math.round(targetDistanceKm).toLocaleString()} كم`
                      : `Bearing: ${Math.round(targetBearing)}° · Distance: ${Math.round(targetDistanceKm).toLocaleString()} km`}
                </div>
              </div>
            </div>
            <span className="font-mono text-sm font-bold text-amber-400 shrink-0" dir="ltr">
              {Math.round(targetBearing)}°
            </span>
          </div>
        </section>

        {/* Target Selection & Location Reference */}
        <section
          className="rounded-2xl border p-4 space-y-3"
          style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
        >
          <div className="space-y-1.5">
            <label className="text-xs font-semibold block" style={{ color: 'var(--ui-muted)' }}>
              {isAr ? 'الوجهة على البوصلة' : 'Compass Target'}
            </label>
            <select
              value={targetIso2}
              onChange={(e) => setTargetIso2(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
            >
              <option value="qibla">
                {isAr ? 'اتجاه القبلة — مكة المكرمة' : 'Qibla — Mecca'}
              </option>
              {sortedCountries.map((c) => (
                <option key={c.iso2} value={c.iso2}>
                  {c.names[uiLang] || c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold block" style={{ color: 'var(--ui-muted)' }}>
              {isAr ? 'موقعي الحالي (عند عدم توفر GPS)' : 'Current Location (manual fallback)'}
            </label>
            <select
              value=""
              onChange={(e) => {
                const found = COUNTRIES_DATA.find((c) => c.iso2 === e.target.value);
                if (found) {
                  setUserCoords({ lat: found.lat, lng: found.lng });
                }
              }}
              className="w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
            >
              <option value="">
                {isAr
                  ? `الإحداثيات الحالية: ${userCoords.lat.toFixed(2)}°، ${userCoords.lng.toFixed(2)}°`
                  : `Current: ${userCoords.lat.toFixed(2)}°, ${userCoords.lng.toFixed(2)}°`}
              </option>
              {sortedCountries.map((c) => (
                <option key={`src-${c.iso2}`} value={c.iso2}>
                  {c.names[uiLang] || c.name}
                </option>
              ))}
            </select>
          </div>

          {!sensorActive && (
            <div className="pt-2 border-t space-y-2" style={{ borderColor: 'var(--ui-border)' }}>
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: 'var(--ui-muted)' }}>
                  {isAr ? 'تدوير يدوي للبوصلة (في حال عدم توفر المستشعر)' : 'Manual heading rotation'}
                </span>
                <button
                  type="button"
                  onClick={() => setHeading(0)}
                  className="inline-flex items-center gap-1 text-xs font-medium"
                  style={{ color: 'var(--ui-accent)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تصفير' : 'Reset'}</span>
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={359}
                value={heading}
                onChange={(e) => setHeading(Number(e.target.value))}
                className="w-full accent-teal-500"
              />
            </div>
          )}

          <div className="flex items-center gap-2 text-[11px]" style={{ color: 'var(--ui-muted)' }}>
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>
              {sensorActive
                ? isAr
                  ? 'مستشعر البوصلة نشط — وجّه الهاتف أفقياً للحصول على أدق قراءة.'
                  : 'Compass sensor active — hold device flat for best accuracy.'
                : isAr
                  ? 'حرّك الهاتف على شكل رقم 8 لمعايرة المستشعر أو استخدم الشريط اليدوي أعلاه.'
                  : 'Move device in a figure-8 to calibrate sensor or use manual slider above.'}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
