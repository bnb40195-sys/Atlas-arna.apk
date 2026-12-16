import React, { useMemo, useRef, useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { geoMercator, geoPath, geoGraticule10 } from 'd3-geo';
import { feature, merge } from 'topojson-client';
import type { Topology, GeometryCollection, Polygon, MultiPolygon } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import {
  Plus,
  Minus,
  RotateCcw,
  Compass,
  Layers,
  X,
  MapPin,
  Search,
  ChevronRight,
  ChevronLeft,
  Landmark,
  Sparkles,
  Crown,
  Globe2,
  Waves,
  BookOpen,
  Trophy,
  Camera,
} from 'lucide-react';
import type { LanguageCode } from '../types/atlas';
import {
  ArchaeologicalSiteRecord,
  AtlasPreferences,
  CityRecord,
  CountryRecord,
  CustomMapColors,
  GeoFeatureCategory,
  GeoFeatureRecord,
  MapLayerVisibility,
  MapTarget,
  MapTheme,
  StateRecord,
} from '../types/atlas';
import {
  COUNTRIES_DATA,
  CITIES_DATA,
  STATES_DATA,
  formatArea,
  formatPopulation,
} from '../data/atlasData';
import { GEO_FEATURES_DATA } from '../data/geoFeatures';
import { ARCHAEOLOGICAL_SITES, getCountryHeritage } from '../data/heritageData';
import {
  getCountryBorders,
  getCountryFifaRanking,
  getCountryWikiArticle,
} from '../data/wikiData';
import { CONTINENT_AR, UI_STRINGS } from '../data/i18n';
import { HeritageMediaBanner } from './HeritageMediaBanner';

interface AtlasMapProps {
  preferences: AtlasPreferences;
  mapTarget: MapTarget | null;
  onClearTarget: () => void;
  onUpdateTheme: (theme: MapTheme) => void;
  onUpdateCustomColors: (colors: CustomMapColors) => void;
  onUpdateLayers: (layers: MapLayerVisibility) => void;
  onSelectTarget: (target: MapTarget) => void;
  onOpenWiki?: (countryIso2: string) => void;
}

interface CountryFeature {
  type: 'Feature';
  id?: string | number;
  properties: {
    name?: string;
  };
  geometry: GeoJSON.Geometry;
}

interface ResolvedMapPalette {
  ocean: string;
  graticule: string;
  land: string;
  landHover: string;
  landKnown: string;
  selected: string;
  border: string;
  label: string;
  labelStroke: string;
  cityDot: string;
  cityCap: string;
  islandDot: string;
}

const PRESET_THEMES: Record<
  Exclude<MapTheme, 'custom'>,
  { nameAr: string; nameEn: string } & ResolvedMapPalette
> = {
  dark: {
    nameAr: 'الأطلس الداكن',
    nameEn: 'Dark Atlas',
    ocean: '#0d1524',
    graticule: '#18243a',
    land: '#1e293b',
    landHover: '#2c3c54',
    landKnown: '#243146',
    selected: '#14b8a6',
    border: '#3b4c68',
    label: '#e2e8f0',
    labelStroke: '#0d1524',
    cityDot: '#94a3b8',
    cityCap: '#f59e0b',
    islandDot: '#38bdf8',
  },
  classic: {
    nameAr: 'الأطلس الكلاسيكي',
    nameEn: 'Classic Daylight',
    ocean: '#c7e2f4',
    graticule: '#b2d3ea',
    land: '#f2efe4',
    landHover: '#e5dfc9',
    landKnown: '#eae5d5',
    selected: '#0d9488',
    border: '#9aa8b8',
    label: '#1e293b',
    labelStroke: '#f2efe4',
    cityDot: '#475569',
    cityCap: '#d97706',
    islandDot: '#0284c7',
  },
  topo: {
    nameAr: 'الطوبوغرافي',
    nameEn: 'Topographic',
    ocean: '#122a33',
    graticule: '#1a3a47',
    land: '#2a3a32',
    landHover: '#374c41',
    landKnown: '#304239',
    selected: '#f59e0b',
    border: '#4e675a',
    label: '#ecfdf5',
    labelStroke: '#122a33',
    cityDot: '#a7f3d0',
    cityCap: '#fbbf24',
    islandDot: '#34d399',
  },
  contrast: {
    nameAr: 'تباين عالٍ',
    nameEn: 'High Contrast',
    ocean: '#060608',
    graticule: '#16161a',
    land: '#16161a',
    landHover: '#27272e',
    landKnown: '#1e1e24',
    selected: '#22d3ee',
    border: '#71717a',
    label: '#ffffff',
    labelStroke: '#060608',
    cityDot: '#d4d4d8',
    cityCap: '#22d3ee',
    islandDot: '#22d3ee',
  },
};

function adjustHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.min(255, Math.max(0, parseInt(clean.slice(0, 2), 16) + amount));
  const g = Math.min(255, Math.max(0, parseInt(clean.slice(2, 4), 16) + amount));
  const b = Math.min(255, Math.max(0, parseInt(clean.slice(4, 6), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b
    .toString(16)
    .padStart(2, '0')}`;
}

function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.58;
}

function resolvePalette(theme: MapTheme, custom: CustomMapColors): ResolvedMapPalette {
  if (theme !== 'custom') {
    return PRESET_THEMES[theme];
  }
  const oceanLight = isLightColor(custom.ocean);
  const landLight = isLightColor(custom.land);
  return {
    ocean: custom.ocean,
    graticule: adjustHex(custom.ocean, oceanLight ? -18 : 14),
    land: custom.land,
    landHover: adjustHex(custom.land, landLight ? -16 : 22),
    landKnown: adjustHex(custom.land, landLight ? -7 : 10),
    selected: custom.selected,
    border: custom.border,
    label: landLight ? '#0f172a' : '#f1f5f9',
    labelStroke: landLight ? custom.land : custom.ocean,
    cityDot: landLight ? '#475569' : '#cbd5e1',
    cityCap: '#f59e0b',
    islandDot: oceanLight ? '#0284c7' : '#38bdf8',
  };
}

const FONT_SIZE_PX: Record<AtlasPreferences['fontSize'], { country: number; city: number }> = {
  small: { country: 8.5, city: 7.5 },
  medium: { country: 10.5, city: 9 },
  large: { country: 12.5, city: 10.5 },
  xlarge: { country: 14.5, city: 12 },
};

const NICE_SCALE_KM = [5, 10, 25, 50, 100, 200, 500, 1000, 2000, 4000];

const FEATURE_LAYER_KEY: Record<GeoFeatureCategory, keyof MapLayerVisibility> = {
  strait: 'straits',
  ocean: 'oceans',
  passage: 'passages',
  sea: 'seas',
  river: 'rivers',
  lake: 'lakes',
  desert: 'deserts',
  forest: 'forests',
};

const FEATURE_COLORS: Record<GeoFeatureCategory, string> = {
  ocean: '#38bdf8',
  sea: '#0ea5e9',
  strait: '#2dd4bf',
  passage: '#22d3ee',
  river: '#60a5fa',
  lake: '#06b6d4',
  desert: '#f59e0b',
  forest: '#10b981',
};

interface CompiledCountryItem {
  key: string;
  paddedId: string;
  matchedCountry: CountryRecord | null;
  fallbackName: string;
  d: string;
}

interface CountriesLayerProps {
  compiledCountries: CompiledCountryItem[];
  graticulePath: string;
  palette: ResolvedMapPalette;
  zoom: number;
  selectedIsoNumeric: string | null;
  hoveredCountryId: string | null;
  mapLanguage: LanguageCode;
  isTouchRef: React.MutableRefObject<boolean>;
  dragMovedRef: React.MutableRefObject<boolean>;
  onHover: (id: string, name: string, clientX: number, clientY: number) => void;
  onMoveHover: (name: string, clientX: number, clientY: number) => void;
  onSelectCountry: (country: CountryRecord) => void;
}

const CountriesLayer = React.memo<CountriesLayerProps>(
  ({
    compiledCountries,
    graticulePath,
    palette,
    zoom,
    selectedIsoNumeric,
    hoveredCountryId,
    mapLanguage,
    isTouchRef,
    dragMovedRef,
    onHover,
    onMoveHover,
    onSelectCountry,
  }) => {
    const baseStroke = Math.max(0.4, 0.85 / Math.sqrt(zoom)) / zoom;
    const selectedStroke = 1.5 / zoom;

    return (
      <>
        <path d={graticulePath} fill="none" stroke={palette.graticule} strokeWidth={0.75 / zoom} />
        {compiledCountries.map((item) => {
          const { key, paddedId, matchedCountry, fallbackName, d } = item;
          const isSelected =
            selectedIsoNumeric !== null &&
            matchedCountry !== null &&
            selectedIsoNumeric === matchedCountry.isoNumeric;
          const isHovered = hoveredCountryId === paddedId;

          const fill = isSelected
            ? palette.selected
            : isHovered
              ? palette.landHover
              : matchedCountry
                ? palette.landKnown
                : palette.land;

          const displayName = matchedCountry?.names[mapLanguage] || fallbackName;

          return (
            <path
              key={key}
              d={d}
              fill={fill}
              stroke={palette.border}
              strokeWidth={isSelected ? selectedStroke : baseStroke}
              onMouseEnter={(ev) => {
                if (isTouchRef.current || !displayName) return;
                onHover(paddedId, displayName, ev.clientX, ev.clientY);
              }}
              onMouseMove={(ev) => {
                if (isTouchRef.current || !displayName) return;
                onMoveHover(displayName, ev.clientX, ev.clientY);
              }}
              onClick={() => {
                if (dragMovedRef.current) return;
                if (matchedCountry) {
                  onSelectCountry(matchedCountry);
                }
              }}
            />
          );
        })}
      </>
    );
  }
);

export const AtlasMap: React.FC<AtlasMapProps> = ({
  preferences,
  mapTarget,
  onClearTarget,
  onUpdateTheme,
  onUpdateCustomColors,
  onUpdateLayers,
  onSelectTarget,
  onOpenWiki,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgStageRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 960, height: 640 });
  const [zoom, setZoom] = useState(1.2);
  const [pan, setPan] = useState({ x: 0, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const isTouchRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
    moved: false,
  });
  const dragMovedRef = useRef(false);
  const gestureRef = useRef<{
    active: boolean;
    tx: number;
    ty: number;
    scale: number;
    nextPanX: number;
    nextPanY: number;
    nextZoom: number;
    rafId: number | null;
  }>({
    active: false,
    tx: 0,
    ty: 0,
    scale: 1,
    nextPanX: 0,
    nextPanY: 20,
    nextZoom: 1.2,
    rafId: null,
  });

  const [hoveredCountryId, setHoveredCountryId] = useState<string | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{ name: string; x: number; y: number } | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryRecord | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityRecord | null>(null);
  const [selectedState, setSelectedState] = useState<StateRecord | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<GeoFeatureRecord | null>(null);
  const [selectedSite, setSelectedSite] = useState<ArchaeologicalSiteRecord | null>(null);
  const [activeHighlights, setActiveHighlights] = useState<{
    label: string;
    centerLat: number;
    centerLng: number;
    points: { name: string; lat: number; lng: number }[];
    borderCountryIsos?: string[];
    borderRings?: [number, number][][];
  } | null>(null);
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const [quickSearchFocused, setQuickSearchFocused] = useState(false);

  const uiLang = preferences.uiLanguage;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartRef = useRef<{
    dist: number;
    zoom: number;
    panX: number;
    panY: number;
    midX: number;
    midY: number;
  } | null>(null);

  useLayoutEffect(() => {
    if (svgStageRef.current && !gestureRef.current.active) {
      svgStageRef.current.style.transform = '';
    }
  }, [pan, zoom]);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize((prev) =>
          Math.abs(prev.width - rect.width) > 0.5 || Math.abs(prev.height - rect.height) > 0.5
            ? { width: rect.width, height: rect.height }
            : prev
        );
      }
    };
    measure();
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setSize((prev) =>
            Math.abs(prev.width - width) > 0.5 || Math.abs(prev.height - height) > 0.5
              ? { width, height }
              : prev
          );
        }
      }
    });
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const countryByNumeric = useMemo(() => {
    const map = new Map<string, CountryRecord>();
    for (const c of COUNTRIES_DATA) {
      map.set(c.isoNumeric, c);
      map.set(String(Number(c.isoNumeric)), c);
    }
    return map;
  }, []);

  const countryByIso2 = useMemo(() => {
    const map = new Map<string, CountryRecord>();
    for (const c of COUNTRIES_DATA) {
      map.set(c.iso2, c);
    }
    return map;
  }, []);

  // Exclude Antarctica (010), remove Israel (376) -> Palestine (275), Somaliland -> Somalia (706)
  const countriesGeo = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const fc = feature(topo, topo.objects.countries);
    return (fc.features as unknown as CountryFeature[])
      .filter((f) => String(f.id) !== '010')
      .map((f) => {
        const rawId = String(f.id ?? '');
        const rawName = (f.properties?.name || '').toLowerCase();
        if (rawId === '376' || rawName === 'israel') {
          return {
            ...f,
            id: '275',
            properties: { ...f.properties, name: 'Palestine' },
          };
        }
        if (rawName === 'somaliland') {
          return {
            ...f,
            id: '706',
            properties: { ...f.properties, name: 'Somalia' },
          };
        }
        if (rawName === 'n. cyprus') {
          return {
            ...f,
            id: '196',
            properties: { ...f.properties, name: 'Cyprus' },
          };
        }
        if (rawName === 'kosovo') {
          return {
            ...f,
            id: '926',
            properties: { ...f.properties, name: 'Kosovo' },
          };
        }
        return f;
      });
  }, []);

  const baseScale = useMemo(() => Math.max(110, Math.min(size.width / 6.2, size.height / 3.8)), [size]);

  const baseProjection = useMemo(() => {
    return geoMercator()
      .scale(baseScale)
      .translate([size.width / 2, size.height / 2]);
  }, [baseScale, size.width, size.height]);

  const basePathGenerator = useMemo(() => geoPath().projection(baseProjection), [baseProjection]);
  const graticulePath = useMemo(() => basePathGenerator(geoGraticule10()) || '', [basePathGenerator]);

  const compiledCountries = useMemo(() => {
    return countriesGeo.map((geo, idx) => {
      const idStr = String(geo.id ?? idx);
      const paddedId = idStr.padStart(3, '0');
      const matchedCountry = countryByNumeric.get(paddedId) || countryByNumeric.get(idStr) || null;
      return {
        key: `${paddedId}-${idx}`,
        paddedId,
        matchedCountry,
        fallbackName: geo.properties?.name || '',
        d: basePathGenerator(geo) || '',
      };
    });
  }, [countriesGeo, basePathGenerator, countryByNumeric]);

  const projection = useMemo(() => {
    return geoMercator()
      .scale(baseScale * zoom)
      .translate([size.width / 2 + pan.x, size.height / 2 + pan.y]);
  }, [baseScale, zoom, size.width, size.height, pan.x, pan.y]);

  const flyToCoordinates = useCallback(
    (lng: number, lat: number, targetZoom: number) => {
      const baseProj = geoMercator()
        .scale(baseScale * targetZoom)
        .translate([size.width / 2, size.height / 2]);
      const projected = baseProj([lng, lat]);
      if (projected) {
        setZoom(targetZoom);
        setPan({
          x: size.width / 2 - projected[0],
          y: size.height / 2 - projected[1],
        });
      }
    },
    [baseScale, size.width, size.height]
  );

  useEffect(() => {
    if (!mapTarget) return;
    flyToCoordinates(mapTarget.lng, mapTarget.lat, mapTarget.zoom);

    if (
      (mapTarget.highlights && mapTarget.highlights.length > 0) ||
      (mapTarget.borderRings && mapTarget.borderRings.length > 0) ||
      (mapTarget.borderCountryIsos && mapTarget.borderCountryIsos.length > 0)
    ) {
      setActiveHighlights({
        label: mapTarget.label,
        centerLat: mapTarget.lat,
        centerLng: mapTarget.lng,
        points: mapTarget.highlights || [],
        borderCountryIsos: mapTarget.borderCountryIsos,
        borderRings: mapTarget.borderRings,
      });
    } else {
      setActiveHighlights(null);
    }

    if (mapTarget.type === 'feature') {
      const feat =
        GEO_FEATURES_DATA.find((f) => f.id === mapTarget.featureId) ||
        GEO_FEATURES_DATA.find(
          (f) => f.nameEn === mapTarget.label || f.nameAr === mapTarget.label
        ) ||
        null;
      setSelectedFeature(feat);
      setSelectedSite(null);
      setSelectedCountry(null);
      setSelectedCity(null);
      setSelectedState(null);
      return;
    }

    if (mapTarget.type === 'heritage') {
      const site =
        ARCHAEOLOGICAL_SITES.find((s) => s.id === mapTarget.siteId) ||
        ARCHAEOLOGICAL_SITES.find(
          (s) => s.nameEn === mapTarget.label || s.nameAr === mapTarget.label
        ) ||
        null;
      setSelectedSite(site);
      setSelectedFeature(null);
      setSelectedCountry(null);
      setSelectedCity(null);
      setSelectedState(null);
      return;
    }

    setSelectedFeature(null);
    setSelectedSite(null);

    if (mapTarget.countryIso2) {
      const c = countryByIso2.get(mapTarget.countryIso2) || null;
      setSelectedCountry(c);
    } else if (mapTarget.countryIsoNumeric) {
      const c = countryByNumeric.get(mapTarget.countryIsoNumeric) || null;
      setSelectedCountry(c);
    }

    if (mapTarget.type === 'city') {
      const cityMatch =
        CITIES_DATA.find(
          (ct) =>
            ct.name.toLowerCase() === mapTarget.label.toLowerCase() &&
            (!mapTarget.countryIso2 || ct.countryIso2 === mapTarget.countryIso2)
        ) || null;
      setSelectedCity(cityMatch);
      setSelectedState(null);
    } else if (mapTarget.type === 'state') {
      const stateMatch =
        STATES_DATA.find(
          (st) =>
            st.name.toLowerCase() === mapTarget.label.toLowerCase() &&
            (!mapTarget.countryIso2 || st.countryIso2 === mapTarget.countryIso2)
        ) || null;
      setSelectedState(stateMatch);
      setSelectedCity(null);
    } else {
      setSelectedCity(null);
      setSelectedState(null);
    }
  }, [mapTarget, flyToCoordinates, countryByIso2, countryByNumeric]);

  const scheduleStageTransform = useCallback(() => {
    const g = gestureRef.current;
    if (g.rafId !== null) return;
    g.rafId = requestAnimationFrame(() => {
      g.rafId = null;
      if (svgStageRef.current && g.active) {
        svgStageRef.current.style.transform = `translate3d(${g.tx}px, ${g.ty}px, 0px) scale(${g.scale})`;
      }
    });
  }, []);

  const commitGesture = useCallback(() => {
    const g = gestureRef.current;
    if (g.rafId !== null) {
      cancelAnimationFrame(g.rafId);
      g.rafId = null;
    }
    if (!g.active) return;
    g.active = false;
    setZoom(g.nextZoom);
    setPan({ x: g.nextPanX, y: g.nextPanY });
  }, []);

  useEffect(() => {
    return () => {
      if (gestureRef.current.rafId !== null) {
        cancelAnimationFrame(gestureRef.current.rafId);
      }
    };
  }, []);

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const factor = e.deltaY < 0 ? 1.25 : 0.8;
    const nextZoom = Math.min(24, Math.max(0.85, zoom * factor));
    const ratio = nextZoom / zoom;

    const cx = size.width / 2 + pan.x;
    const cy = size.height / 2 + pan.y;
    const nextCx = mx - (mx - cx) * ratio;
    const nextCy = my - (my - cy) * ratio;

    setZoom(nextZoom);
    setPan({
      x: nextCx - size.width / 2,
      y: nextCy - size.height / 2,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    isTouchRef.current = e.pointerType === 'touch';
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on virtual pointers
    }
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2) {
      const baseZoom = gestureRef.current.active ? gestureRef.current.nextZoom : zoom;
      const basePanX = gestureRef.current.active ? gestureRef.current.nextPanX : pan.x;
      const basePanY = gestureRef.current.active ? gestureRef.current.nextPanY : pan.y;
      if (gestureRef.current.active) {
        commitGesture();
        if (svgStageRef.current) svgStageRef.current.style.transform = '';
      }

      const pts = Array.from(activePointersRef.current.values());
      const dx = pts[1].x - pts[0].x;
      const dy = pts[1].y - pts[0].y;
      const dist = Math.hypot(dx, dy);
      const rect = e.currentTarget.getBoundingClientRect();
      const midX = (pts[0].x + pts[1].x) / 2 - rect.left;
      const midY = (pts[0].y + pts[1].y) / 2 - rect.top;
      pinchStartRef.current = {
        dist: Math.max(1, dist),
        zoom: baseZoom,
        panX: basePanX,
        panY: basePanY,
        midX,
        midY,
      };
      dragStartRef.current.moved = true;
      dragMovedRef.current = true;
      isDraggingRef.current = false;
      setIsDragging(false);
      return;
    }

    if (activePointersRef.current.size === 1) {
      pinchStartRef.current = null;
      isDraggingRef.current = true;
      dragMovedRef.current = false;
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: pan.x,
        panY: pan.y,
        moved: false,
      };
      gestureRef.current.nextPanX = pan.x;
      gestureRef.current.nextPanY = pan.y;
      gestureRef.current.nextZoom = zoom;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    isTouchRef.current = e.pointerType === 'touch';
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const rect = e.currentTarget.getBoundingClientRect();
      const midX = (pts[0].x + pts[1].x) / 2 - rect.left;
      const midY = (pts[0].y + pts[1].y) / 2 - rect.top;
      const start = pinchStartRef.current;

      const nextZoom = Math.min(24, Math.max(0.85, start.zoom * (dist / start.dist)));
      const ratio = nextZoom / start.zoom;
      const tx = midX - start.midX * ratio;
      const ty = midY - start.midY * ratio;
      const startCx = size.width / 2 + start.panX;
      const startCy = size.height / 2 + start.panY;
      const nextCx = tx + startCx * ratio;
      const nextCy = ty + startCy * ratio;

      gestureRef.current.active = true;
      gestureRef.current.tx = tx;
      gestureRef.current.ty = ty;
      gestureRef.current.scale = ratio;
      gestureRef.current.nextZoom = nextZoom;
      gestureRef.current.nextPanX = nextCx - size.width / 2;
      gestureRef.current.nextPanY = nextCy - size.height / 2;
      scheduleStageTransform();
      return;
    }

    if (isDraggingRef.current && activePointersRef.current.size <= 1) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (!dragStartRef.current.moved && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
        dragStartRef.current.moved = true;
        dragMovedRef.current = true;
        setIsDragging(true);
      }
      if (dragStartRef.current.moved) {
        gestureRef.current.active = true;
        gestureRef.current.tx = dx;
        gestureRef.current.ty = dy;
        gestureRef.current.scale = 1;
        gestureRef.current.nextZoom = zoom;
        gestureRef.current.nextPanX = dragStartRef.current.panX + dx;
        gestureRef.current.nextPanY = dragStartRef.current.panY + dy;
        scheduleStageTransform();
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (activePointersRef.current.size === 1) {
      const nextPanX = gestureRef.current.active ? gestureRef.current.nextPanX : pan.x;
      const nextPanY = gestureRef.current.active ? gestureRef.current.nextPanY : pan.y;
      if (gestureRef.current.active) {
        commitGesture();
        if (svgStageRef.current) svgStageRef.current.style.transform = '';
      }
      const remaining = Array.from(activePointersRef.current.values())[0];
      dragStartRef.current = {
        x: remaining.x,
        y: remaining.y,
        panX: nextPanX,
        panY: nextPanY,
        moved: true,
      };
      dragMovedRef.current = true;
      isDraggingRef.current = true;
    } else {
      isDraggingRef.current = false;
      setIsDragging(false);
      if (gestureRef.current.active) {
        commitGesture();
      }
    }
  };

  const handleZoomButton = (factor: number) => {
    const nextZoom = Math.min(24, Math.max(0.85, zoom * factor));
    const ratio = nextZoom / zoom;
    setZoom(nextZoom);
    setPan((p) => ({ x: p.x * ratio, y: p.y * ratio }));
  };

  const handleResetView = () => {
    setZoom(1.2);
    setPan({ x: 0, y: 20 });
    setSelectedCountry(null);
    setSelectedCity(null);
    setSelectedState(null);
    setSelectedFeature(null);
    setSelectedSite(null);
    setActiveHighlights(null);
    onClearTarget();
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGpsStatus(t.map.gpsUnsupported);
      return;
    }
    setGpsStatus(t.map.gpsAcquiring);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setGpsLocation({ lat: latitude, lng: longitude });
        setGpsStatus(`${t.map.gpsCentered} ${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`);
        flyToCoordinates(longitude, latitude, 6.5);
        setTimeout(() => setGpsStatus(null), 4000);
      },
      () => {
        setGpsStatus(t.map.gpsDenied);
        setTimeout(() => setGpsStatus(null), 4500);
      },
      { timeout: 8000 }
    );
  };

  const scaleBarData = useMemo(() => {
    const centerGeo = projection.invert?.([size.width / 2, size.height / 2]);
    const centerLat = centerGeo ? Math.max(-80, Math.min(80, centerGeo[1])) : 0;
    const earthRadiusKm = 6371;
    const kmPerPixel =
      (earthRadiusKm * Math.cos((centerLat * Math.PI) / 180)) / (baseScale * zoom);
    const targetKm = kmPerPixel * 110;

    let bestKm = NICE_SCALE_KM[NICE_SCALE_KM.length - 1];
    for (const candidate of NICE_SCALE_KM) {
      if (candidate >= targetKm * 0.55) {
        bestKm = candidate;
        break;
      }
    }
    const barPx = Math.max(44, Math.min(160, bestKm / kmPerPixel));
    return { km: bestKm, px: barPx };
  }, [projection, size.width, size.height, baseScale, zoom]);

  const palette = useMemo(
    () => resolvePalette(preferences.mapTheme, preferences.customMapColors),
    [preferences.mapTheme, preferences.customMapColors]
  );
  const fontSizes = FONT_SIZE_PX[preferences.fontSize];

  const quickResults = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (!q) return [];

    const matchedCountries = COUNTRIES_DATA.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.names.ar.toLowerCase().includes(q) ||
        c.names[preferences.searchLanguage].toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.capitalLocalized.ar.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((c) => ({
        kind: c.isTerritory ? t.search.islandLabel : t.search.countryLabel,
        label: c.names[preferences.searchLanguage] || c.name,
        sub: `${uiLang === 'ar' ? CONTINENT_AR[c.continent] : c.continent} · ${
          c.capitalLocalized[preferences.searchLanguage]
        }`,
        iso2: c.iso2,
        target: {
          type: 'country' as const,
          label: c.name,
          lat: c.lat,
          lng: c.lng,
          zoom: c.areaKm2 > 2_000_000 ? 2.6 : c.areaKm2 > 150_000 ? 4.4 : c.areaKm2 > 5_000 ? 6.5 : 9,
          countryIso2: c.iso2,
          countryIsoNumeric: c.isoNumeric,
        },
      }));

    const matchedCities = CITIES_DATA.filter(
      (ct) =>
        ct.name.toLowerCase().includes(q) ||
        ct.names.ar.toLowerCase().includes(q) ||
        ct.names[preferences.searchLanguage].toLowerCase().includes(q)
    )
      .slice(0, 2)
      .map((ct) => ({
        kind: t.search.cityLabel,
        label: ct.names[preferences.searchLanguage] || ct.name,
        sub: `${ct.stateName} · ${formatPopulation(ct.population, uiLang)}`,
        iso2: ct.countryIso2,
        target: {
          type: 'city' as const,
          label: ct.name,
          lat: ct.lat,
          lng: ct.lng,
          zoom: 8.5,
          countryIso2: ct.countryIso2,
        },
      }));

    const matchedFeatures = GEO_FEATURES_DATA.filter(
      (f) => f.nameAr.toLowerCase().includes(q) || f.nameEn.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((f) => ({
        kind: t.features[f.category],
        label: uiLang === 'ar' ? f.nameAr : f.nameEn,
        sub: uiLang === 'ar' ? f.regionAr : f.regionEn,
        iso2: undefined as string | undefined,
        target: {
          type: 'feature' as const,
          label: uiLang === 'ar' ? f.nameAr : f.nameEn,
          lat: f.lat,
          lng: f.lng,
          zoom: f.category === 'ocean' ? 2.4 : f.category === 'sea' || f.category === 'desert' ? 4.2 : 6.2,
          featureId: f.id,
        },
      }));

    const matchedSites = ARCHAEOLOGICAL_SITES.filter(
      (s) => s.nameAr.toLowerCase().includes(q) || s.nameEn.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((s) => ({
        kind: t.heritage.archaeologicalSites,
        label: uiLang === 'ar' ? s.nameAr : s.nameEn,
        sub: uiLang === 'ar' ? s.eraAr : s.eraEn,
        iso2: s.countryIso2,
        target: {
          type: 'heritage' as const,
          label: uiLang === 'ar' ? s.nameAr : s.nameEn,
          lat: s.lat,
          lng: s.lng,
          zoom: 6.8,
          countryIso2: s.countryIso2,
          siteId: s.id,
        },
      }));

    return [...matchedCountries, ...matchedFeatures, ...matchedSites, ...matchedCities].slice(0, 9);
  }, [quickSearch, preferences.searchLanguage, t, uiLang]);

  const visibleCities = useMemo(() => {
    if (zoom < 2.2) return [];
    if (zoom < 3.4) {
      return CITIES_DATA.filter(
        (c) => (c.isCapital && c.population >= 1_200_000) || selectedCountry?.iso2 === c.countryIso2
      );
    }
    if (zoom < 5.0) {
      return CITIES_DATA.filter(
        (c) => c.isCapital || c.population >= 1_000_000 || selectedCountry?.iso2 === c.countryIso2
      );
    }
    return CITIES_DATA;
  }, [zoom, selectedCountry]);

  const visibleIslandMarkers = useMemo(() => {
    if (!preferences.mapLayers.islands) return [];
    return COUNTRIES_DATA.filter((c) => c.isTerritory || c.areaKm2 < 25000);
  }, [preferences.mapLayers.islands]);

  const visibleGeoFeatures = useMemo(() => {
    return GEO_FEATURES_DATA.filter((feat) => {
      const layerKey = FEATURE_LAYER_KEY[feat.category];
      if (!preferences.mapLayers[layerKey]) return false;
      if (feat.category === 'ocean' || feat.category === 'sea') return true;
      return zoom >= 1.1;
    });
  }, [preferences.mapLayers, zoom]);

  const visibleHeritageSites = useMemo(() => {
    if (!preferences.mapLayers.heritage) return [];
    return ARCHAEOLOGICAL_SITES;
  }, [preferences.mapLayers.heritage]);

  const visibleCountryLabels = useMemo(() => {
    return COUNTRIES_DATA.filter(
      (c) =>
        (!c.isTerritory && c.areaKm2 >= 25000 && (zoom >= 2.2 || c.areaKm2 > 750_000)) ||
        (zoom >= 4.2 && !c.isTerritory)
    );
  }, [zoom]);

  const handleCountryHover = useCallback((id: string, name: string, clientX: number, clientY: number) => {
    setHoveredCountryId(id);
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setHoveredInfo({
        name,
        x: clientX - rect.left,
        y: clientY - rect.top,
      });
    }
  }, []);

  const handleCountryMoveHover = useCallback((name: string, clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setHoveredInfo({
        name,
        x: clientX - rect.left,
        y: clientY - rect.top,
      });
    }
  }, []);

  const handleCountrySelect = useCallback((country: CountryRecord) => {
    setSelectedCountry(country);
    setSelectedCity(null);
    setSelectedState(null);
    setSelectedFeature(null);
    setSelectedSite(null);
  }, []);

  const historicalBorderPaths = useMemo(() => {
    if (!activeHighlights) return { mergedD: '', ringPaths: [] as string[] };
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;

    let mergedD = '';
    if (activeHighlights.borderCountryIsos && activeHighlights.borderCountryIsos.length > 0) {
      const isoSet = new Set(activeHighlights.borderCountryIsos.map((id) => id.padStart(3, '0')));
      const geoms = topo.objects.countries.geometries.filter(
        (g): g is Polygon<{ name?: string }> | MultiPolygon<{ name?: string }> => {
          if (g.type !== 'Polygon' && g.type !== 'MultiPolygon') return false;
          const gid = String(g.id ?? '').padStart(3, '0');
          return isoSet.has(gid) || (gid === '376' && isoSet.has('275'));
        }
      );
      if (geoms.length > 0) {
        const dissolved = merge(topo, geoms);
        mergedD = basePathGenerator(dissolved) || '';
      }
    }

    const ringPaths = (activeHighlights.borderRings || [])
      .map((ring) => {
        const poly: GeoJSON.Feature<GeoJSON.Polygon> = {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'Polygon',
            coordinates: [ring],
          },
        };
        return basePathGenerator(poly) || '';
      })
      .filter(Boolean);

    return { mergedD, ringPaths };
  }, [activeHighlights, basePathGenerator]);

  const inspectorCountry = selectedCountry;
  const inspectorHeritage = useMemo(
    () => (inspectorCountry ? getCountryHeritage(inspectorCountry) : null),
    [inspectorCountry]
  );
  const inspectorWiki = useMemo(
    () => (inspectorCountry ? getCountryWikiArticle(inspectorCountry) : null),
    [inspectorCountry]
  );
  const inspectorStates = useMemo(
    () => (inspectorCountry ? STATES_DATA.filter((s) => s.countryIso2 === inspectorCountry.iso2) : []),
    [inspectorCountry]
  );
  const inspectorCities = useMemo(
    () => (inspectorCountry ? CITIES_DATA.filter((c) => c.countryIso2 === inspectorCountry.iso2) : []),
    [inspectorCountry]
  );
  const inspectorBorders = useMemo(
    () => (inspectorCountry ? getCountryBorders(inspectorCountry.iso2, COUNTRIES_DATA) : []),
    [inspectorCountry]
  );
  const inspectorFifa = useMemo(
    () => (inspectorCountry ? getCountryFifaRanking(inspectorCountry.iso2) : null),
    [inspectorCountry]
  );

  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  const toggleLayer = (key: keyof MapLayerVisibility) => {
    onUpdateLayers({
      ...preferences.mapLayers,
      [key]: !preferences.mapLayers[key],
    });
  };

  const updateCustomMapColor = (key: keyof CustomMapColors, value: string) => {
    onUpdateTheme('custom');
    onUpdateCustomColors({
      ...preferences.customMapColors,
      [key]: value,
    });
  };

  const layerItems: { key: keyof MapLayerVisibility; label: string; color: string }[] = [
    { key: 'oceans', label: t.map.layerOceans, color: FEATURE_COLORS.ocean },
    { key: 'seas', label: t.map.layerSeas, color: FEATURE_COLORS.sea },
    { key: 'rivers', label: t.map.layerRivers, color: FEATURE_COLORS.river },
    { key: 'lakes', label: t.map.layerLakes, color: FEATURE_COLORS.lake },
    { key: 'straits', label: t.map.layerStraits, color: FEATURE_COLORS.strait },
    { key: 'passages', label: t.map.layerPassages, color: FEATURE_COLORS.passage },
    { key: 'deserts', label: t.map.layerDeserts, color: FEATURE_COLORS.desert },
    { key: 'forests', label: t.map.layerForests, color: FEATURE_COLORS.forest },
    { key: 'heritage', label: t.map.layerHeritage, color: '#fbbf24' },
    { key: 'islands', label: t.map.layerIslands, color: palette.islandDot },
  ];

  const closeAllInspectors = () => {
    setSelectedCountry(null);
    setSelectedCity(null);
    setSelectedState(null);
    setSelectedFeature(null);
    setSelectedSite(null);
    setActiveHighlights(null);
  };

  return (
    <div
      ref={containerRef}
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative w-full h-full overflow-hidden select-none"
      style={{ backgroundColor: palette.ocean }}
    >
      <div
        ref={svgStageRef}
        className="w-full h-full"
        style={{ transformOrigin: '0 0', willChange: 'transform' }}
      >
        <svg
          width={size.width}
          height={size.height}
          className={`block w-full h-full touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{ touchAction: 'none' }}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={(e) => {
            activePointersRef.current.delete(e.pointerId);
            pinchStartRef.current = null;
            isDraggingRef.current = false;
            setIsDragging(false);
            if (gestureRef.current.active) {
              commitGesture();
            }
            setHoveredCountryId(null);
            setHoveredInfo(null);
          }}
          role="img"
          aria-label={t.mapTitle}
        >
          {/* GPU-transformed Graticule & Memoized Country Polygons */}
          <g
            transform={`translate(${size.width / 2 + pan.x}, ${size.height / 2 + pan.y}) scale(${zoom}) translate(${-size.width / 2}, ${-size.height / 2})`}
          >
            <CountriesLayer
              compiledCountries={compiledCountries}
              graticulePath={graticulePath}
              palette={palette}
              zoom={zoom}
              selectedIsoNumeric={selectedCountry?.isoNumeric ?? null}
              hoveredCountryId={hoveredCountryId}
              mapLanguage={preferences.mapLanguage}
              isTouchRef={isTouchRef}
              dragMovedRef={dragMovedRef}
              onHover={handleCountryHover}
              onMoveHover={handleCountryMoveHover}
              onSelectCountry={handleCountrySelect}
            />

            {/* GPU-transformed Historical Empire / Civilization Borders */}
            {historicalBorderPaths.mergedD && (
              <path
                d={historicalBorderPaths.mergedD}
                fill="#14b8a6"
                fillOpacity={0.14}
                stroke="#2dd4bf"
                strokeWidth={1.3}
                strokeOpacity={0.65}
                vectorEffect="non-scaling-stroke"
                pointerEvents="none"
              />
            )}
            {historicalBorderPaths.ringPaths.map((d, idx) => (
              <g key={`hist-border-${idx}`} pointerEvents="none">
                <path
                  d={d}
                  fill="#f59e0b"
                  fillOpacity={0.22}
                  stroke="#fbbf24"
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#fef3c7"
                  strokeWidth={1}
                  strokeDasharray="5 4"
                  strokeOpacity={0.85}
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            ))}
          </g>

        {/* Oceans, Seas, Straits, Passages, Deserts & Forests */}
        <g>
          {visibleGeoFeatures.map((feat) => {
            const pt = projection([feat.lng, feat.lat]);
            if (!pt) return null;
            const [x, y] = pt;
            if (x < -80 || x > size.width + 80 || y < -60 || y > size.height + 60) return null;
            const isSelected = selectedFeature?.id === feat.id;
            const color = FEATURE_COLORS[feat.category];
            const labelText = uiLang === 'ar' ? feat.nameAr : feat.nameEn;

            if (feat.category === 'ocean') {
              return (
                <g
                  key={feat.id}
                  transform={`translate(${x}, ${y})`}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (dragStartRef.current.moved) return;
                    closeAllInspectors();
                    setSelectedFeature(feat);
                  }}
                >
                  <text
                    textAnchor="middle"
                    fontSize={Math.max(11, fontSizes.country + 1.5)}
                    fontWeight={700}
                    letterSpacing={0.5}
                    fill={isSelected ? palette.selected : color}
                    stroke={palette.ocean}
                    strokeWidth={3}
                    paintOrder="stroke"
                    opacity={isSelected ? 1 : 0.85}
                  >
                    {labelText}
                  </text>
                </g>
              );
            }

            const showLabel =
              isSelected ||
              (feat.category === 'sea' && zoom >= 1.35) ||
              ((feat.category === 'desert' || feat.category === 'forest') && zoom >= 1.5) ||
              ((feat.category === 'river' || feat.category === 'lake') && zoom >= 2.0) ||
              zoom >= 2.2;

            return (
              <g
                key={feat.id}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onMouseEnter={(ev) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredInfo({
                      name: labelText,
                      x: ev.clientX - rect.left,
                      y: ev.clientY - rect.top,
                    });
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragStartRef.current.moved) return;
                  closeAllInspectors();
                  setSelectedFeature(feat);
                }}
              >
                <circle
                  r={isSelected ? 6.5 : feat.category === 'sea' ? 3.5 : 3.8}
                  fill={isSelected ? palette.selected : color}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2 : 1}
                  opacity={0.92}
                />
                {showLabel && (
                  <text
                    x={isRtl ? -7 : 7}
                    y={3}
                    textAnchor={isRtl ? 'end' : 'start'}
                    fontSize={fontSizes.city}
                    fontWeight={600}
                    fill={color}
                    stroke={palette.labelStroke}
                    strokeWidth={2.6}
                    paintOrder="stroke"
                  >
                    {labelText}
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {/* Interactive Pins for Small Countries & Dependent Islands */}
        <g>
          {visibleIslandMarkers.map((item) => {
            const pt = projection([item.lng, item.lat]);
            if (!pt) return null;
            const [x, y] = pt;
            if (x < -40 || x > size.width + 40 || y < -40 || y > size.height + 40) return null;
            const isSelected = selectedCountry?.iso2 === item.iso2;
            const labelText = item.names[preferences.mapLanguage] || item.name;

            return (
              <g
                key={`isl-${item.iso2}`}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onMouseEnter={(ev) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredInfo({
                      name: labelText,
                      x: ev.clientX - rect.left,
                      y: ev.clientY - rect.top,
                    });
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragStartRef.current.moved) return;
                  closeAllInspectors();
                  setSelectedCountry(item);
                }}
              >
                <circle
                  r={isSelected ? 6 : zoom >= 3 ? 4 : 2.6}
                  fill={isSelected ? palette.selected : palette.islandDot}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2 : 0.9}
                  opacity={zoom >= 1.8 || isSelected ? 0.95 : 0.75}
                />
                {(zoom >= 3.2 || isSelected) && (
                  <text
                    x={isRtl ? -7 : 7}
                    y={3}
                    textAnchor={isRtl ? 'end' : 'start'}
                    fontSize={fontSizes.city}
                    fontWeight={600}
                    fill={palette.label}
                    stroke={palette.labelStroke}
                    strokeWidth={2.5}
                    paintOrder="stroke"
                  >
                    {labelText}
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {/* Country Name Labels */}
        <g pointerEvents="none">
          {visibleCountryLabels.map((country) => {
            const pt = projection([country.lng, country.lat]);
            if (!pt) return null;
            const [x, y] = pt;
            if (x < -80 || x > size.width + 80 || y < -40 || y > size.height + 40) return null;
            const labelText = country.names[preferences.mapLanguage] || country.name;
            return (
              <text
                key={`lbl-${country.iso2}`}
                x={x}
                y={y}
                textAnchor="middle"
                fontSize={fontSizes.country}
                fontWeight={600}
                fill={palette.label}
                stroke={palette.labelStroke}
                strokeWidth={2.6}
                paintOrder="stroke"
                opacity={zoom >= 2 ? 0.92 : 0.75}
              >
                {labelText}
              </text>
            );
          })}
        </g>

        {/* City Markers */}
        <g>
          {visibleCities.map((city) => {
            const pt = projection([city.lng, city.lat]);
            if (!pt) return null;
            const [x, y] = pt;
            if (x < -40 || x > size.width + 40 || y < -40 || y > size.height + 40) return null;
            const isSelected = selectedCity?.id === city.id;
            const cityLabel = city.names[preferences.mapLanguage] || city.name;

            return (
              <g
                key={city.id}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragStartRef.current.moved) return;
                  closeAllInspectors();
                  setSelectedCity(city);
                  const parentCountry = countryByIso2.get(city.countryIso2) || null;
                  setSelectedCountry(parentCountry);
                }}
              >
                <circle
                  r={isSelected ? 6.5 : city.isCapital ? 4 : 3}
                  fill={isSelected ? palette.selected : city.isCapital ? palette.cityCap : palette.cityDot}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2 : 1.2}
                />
                <text
                  x={isRtl ? -7 : 7}
                  y={3}
                  textAnchor={isRtl ? 'end' : 'start'}
                  fontSize={fontSizes.city}
                  fontWeight={city.isCapital ? 600 : 500}
                  fill={palette.label}
                  stroke={palette.labelStroke}
                  strokeWidth={2.5}
                  paintOrder="stroke"
                >
                  {cityLabel}
                </text>
              </g>
            );
          })}
        </g>

        {/* Archaeological Sites Markers (Diamond gold icons) */}
        <g>
          {visibleHeritageSites.map((site) => {
            const pt = projection([site.lng, site.lat]);
            if (!pt) return null;
            const [x, y] = pt;
            if (x < -40 || x > size.width + 40 || y < -40 || y > size.height + 40) return null;
            const isSelected = selectedSite?.id === site.id;
            const siteLabel = uiLang === 'ar' ? site.nameAr : site.nameEn;

            return (
              <g
                key={site.id}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer"
                onMouseEnter={(ev) => {
                  const rect = containerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setHoveredInfo({
                      name: siteLabel,
                      x: ev.clientX - rect.left,
                      y: ev.clientY - rect.top,
                    });
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragStartRef.current.moved) return;
                  closeAllInspectors();
                  setSelectedSite(site);
                }}
              >
                <polygon
                  points={isSelected ? '0,-7 7,0 0,7 -7,0' : '0,-5 5,0 0,5 -5,0'}
                  fill={isSelected ? palette.selected : '#fbbf24'}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2 : 1}
                />
                {(zoom >= 3.2 || isSelected) && (
                  <text
                    x={isRtl ? -8 : 8}
                    y={3}
                    textAnchor={isRtl ? 'end' : 'start'}
                    fontSize={fontSizes.city}
                    fontWeight={600}
                    fill="#fde68a"
                    stroke={palette.labelStroke}
                    strokeWidth={2.6}
                    paintOrder="stroke"
                  >
                    {siteLabel}
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {activeHighlights && (() => {
          const centerPt = projection([activeHighlights.centerLng, activeHighlights.centerLat]);
          const hasBorders =
            (activeHighlights.borderRings && activeHighlights.borderRings.length > 0) ||
            (activeHighlights.borderCountryIsos && activeHighlights.borderCountryIsos.length > 0);
          return (
            <g pointerEvents="none">
              {!hasBorders &&
                centerPt &&
                activeHighlights.points.map((hp, idx) => {
                  const pt = projection([hp.lng, hp.lat]);
                  if (!pt) return null;
                  return (
                    <line
                      key={`hl-line-${idx}`}
                      x1={centerPt[0]}
                      y1={centerPt[1]}
                      x2={pt[0]}
                      y2={pt[1]}
                      stroke="#fbbf24"
                      strokeWidth={1.6}
                      strokeDasharray="5 4"
                      opacity={0.75}
                    />
                  );
                })}
              {activeHighlights.points.map((hp, idx) => {
                const pt = projection([hp.lng, hp.lat]);
                if (!pt) return null;
                return (
                  <g key={`hl-pt-${idx}`} transform={`translate(${pt[0]}, ${pt[1]})`}>
                    <circle r={12} fill="#fbbf24" opacity={0.22} />
                    <circle r={5} fill="#fbbf24" stroke="#020617" strokeWidth={1.5} />
                    <text
                      x={isRtl ? -8 : 8}
                      y={3}
                      textAnchor={isRtl ? 'end' : 'start'}
                      fontSize={fontSizes.city}
                      fontWeight={700}
                      fill="#fde68a"
                      stroke={palette.labelStroke}
                      strokeWidth={2.8}
                      paintOrder="stroke"
                    >
                      {hp.name}
                    </text>
                  </g>
                );
              })}
              {centerPt && (
                <g transform={`translate(${centerPt[0]}, ${centerPt[1]})`}>
                  <circle r={18} fill="#f59e0b" opacity={0.18} />
                  <polygon
                    points="0,-8 8,0 0,8 -8,0"
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth={1.8}
                  />
                </g>
              )}
            </g>
          );
        })()}

        {selectedState && (() => {
          const pt = projection([selectedState.lng, selectedState.lat]);
          if (!pt) return null;
          return (
            <g transform={`translate(${pt[0]}, ${pt[1]})`} pointerEvents="none">
              <circle r={12} fill={palette.selected} opacity={0.25} />
              <circle r={5.5} fill={palette.selected} stroke="#ffffff" strokeWidth={2} />
            </g>
          );
        })()}

        {gpsLocation && (() => {
          const pt = projection([gpsLocation.lng, gpsLocation.lat]);
          if (!pt) return null;
          return (
            <g transform={`translate(${pt[0]}, ${pt[1]})`} pointerEvents="none">
              <circle r={14} fill="#3b82f6" opacity={0.24} />
              <circle r={6} fill="#3b82f6" stroke="#ffffff" strokeWidth={2.2} />
            </g>
          );
        })()}
        </svg>
      </div>

      {/* Top Quick Search Bar */}
      <div
        className={`absolute top-3 z-20 ${
          isRtl ? 'right-3 left-16 sm:left-auto sm:w-80' : 'left-3 right-16 sm:right-auto sm:w-80'
        }`}
      >
        <div className="relative">
          <div
            className="flex items-center backdrop-blur-md border rounded-xl shadow-lg px-3 h-11 gap-2"
            style={{
              backgroundColor: 'var(--ui-surface)',
              borderColor: 'var(--ui-border)',
            }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              onFocus={() => setQuickSearchFocused(true)}
              onBlur={() => setTimeout(() => setQuickSearchFocused(false), 180)}
              placeholder={t.map.quickSearchPlaceholder}
              className="w-full bg-transparent text-sm focus:outline-none"
              style={{ color: 'var(--ui-text)' }}
            />
            {quickSearch && (
              <button
                type="button"
                onClick={() => setQuickSearch('')}
                className="p-1 opacity-75 hover:opacity-100"
                aria-label="Clear"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {quickSearchFocused && quickResults.length > 0 && (
            <div
              className="mt-1.5 backdrop-blur-md border rounded-xl shadow-xl overflow-hidden divide-y"
              style={{
                backgroundColor: 'var(--ui-surface)',
                borderColor: 'var(--ui-border)',
              }}
            >
              {quickResults.map((item, idx) => (
                <button
                  key={`${item.kind}-${item.label}-${idx}`}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onSelectTarget(item.target);
                    setQuickSearch('');
                    setQuickSearchFocused(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-start transition-colors hover:opacity-90"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.iso2 ? (
                      <span className={`fi fi-${item.iso2} rounded-xs shrink-0`} />
                    ) : (
                      <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-accent)' }} />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate" style={{ color: 'var(--ui-text)' }}>
                        {item.label}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                        {item.kind} · {item.sub}
                      </div>
                    </div>
                  </div>
                  <ChevronIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map Controls Stack */}
      <div className={`absolute top-3 z-20 flex flex-col gap-2 ${isRtl ? 'left-3' : 'right-3'}`}>
        <div
          className="backdrop-blur-md border rounded-xl shadow-lg flex flex-col divide-y"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          <button
            type="button"
            onClick={() => handleZoomButton(1.4)}
            className="w-11 h-11 flex items-center justify-center rounded-t-xl transition-opacity hover:opacity-80"
            title={t.map.zoomIn}
            aria-label={t.map.zoomIn}
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoomButton(0.72)}
            className="w-11 h-11 flex items-center justify-center transition-opacity hover:opacity-80"
            style={{ borderColor: 'var(--ui-border)' }}
            title={t.map.zoomOut}
            aria-label={t.map.zoomOut}
          >
            <Minus className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            className="w-11 h-11 flex items-center justify-center rounded-b-xl transition-opacity hover:opacity-80"
            style={{ borderColor: 'var(--ui-border)' }}
            title={t.map.resetView}
            aria-label={t.map.resetView}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleLocateMe}
          className="w-11 h-11 backdrop-blur-md border rounded-xl shadow-lg flex items-center justify-center transition-opacity hover:opacity-80"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
          title={t.map.myLocation}
          aria-label={t.map.myLocation}
        >
          <Compass className="w-5 h-5" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setThemeMenuOpen((o) => !o)}
            className="w-11 h-11 backdrop-blur-md border rounded-xl shadow-lg flex items-center justify-center transition-opacity hover:opacity-80"
            style={{
              backgroundColor: themeMenuOpen ? 'var(--ui-accent)' : 'var(--ui-surface)',
              borderColor: themeMenuOpen ? 'var(--ui-accent)' : 'var(--ui-border)',
              color: themeMenuOpen ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
            }}
            title={t.map.mapTheme}
            aria-label={t.map.mapTheme}
          >
            <Layers className="w-5 h-5" />
          </button>

          {themeMenuOpen && (
            <div
              className={`absolute top-0 w-72 max-h-[75vh] overflow-y-auto backdrop-blur-md border rounded-2xl shadow-2xl p-3 z-30 space-y-3 ${
                isRtl ? 'left-13' : 'right-13'
              }`}
              style={{
                backgroundColor: 'var(--ui-surface)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color: 'var(--ui-accent)' }}>
                  {t.map.mapTheme}
                </span>
                <button
                  type="button"
                  onClick={() => setThemeMenuOpen(false)}
                  className="p-1 rounded-md opacity-70 hover:opacity-100"
                  aria-label={t.quiz.close}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Theme Presets */}
              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(PRESET_THEMES) as Exclude<MapTheme, 'custom'>[]).map((key) => {
                  const active = preferences.mapTheme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onUpdateTheme(key)}
                      className="text-start px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-2"
                      style={{
                        backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                        borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                        color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                      }}
                    >
                      <span
                        className="w-3 h-3 rounded-sm shrink-0 border border-white/30"
                        style={{ backgroundColor: PRESET_THEMES[key].ocean }}
                      />
                      <span className="truncate">
                        {uiLang === 'ar' ? PRESET_THEMES[key].nameAr : PRESET_THEMES[key].nameEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Map Colors */}
              <div className="pt-2 border-t space-y-2" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="text-xs font-semibold" style={{ color: 'var(--ui-muted)' }}>
                  {t.map.customColorsTitle}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { key: 'ocean', label: t.map.oceanColor },
                      { key: 'land', label: t.map.landColor },
                      { key: 'border', label: t.map.borderColor },
                      { key: 'selected', label: t.map.selectedColor },
                    ] as const
                  ).map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border text-[11px] cursor-pointer"
                      style={{
                        backgroundColor: 'var(--ui-surface-2)',
                        borderColor: 'var(--ui-border)',
                      }}
                    >
                      <span className="truncate">{item.label}</span>
                      <input
                        type="color"
                        value={preferences.customMapColors[item.key]}
                        onChange={(e) => updateCustomMapColor(item.key, e.target.value)}
                        className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer shrink-0"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Map Feature Layers */}
              <div className="pt-2 border-t space-y-2" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="text-xs font-semibold" style={{ color: 'var(--ui-muted)' }}>
                  {t.map.mapLayersTitle}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {layerItems.map((layer) => {
                    const checked = preferences.mapLayers[layer.key];
                    return (
                      <button
                        key={layer.key}
                        type="button"
                        onClick={() => toggleLayer(layer.key)}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-lg border text-start text-[11px] transition-colors"
                        style={{
                          backgroundColor: checked ? 'var(--ui-surface-2)' : 'transparent',
                          borderColor: checked ? 'var(--ui-accent)' : 'var(--ui-border)',
                          opacity: checked ? 1 : 0.55,
                        }}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: layer.color }}
                        />
                        <span className="truncate">{layer.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hover Tooltip */}
      {hoveredInfo && !isDragging && (
        <div
          className="pointer-events-none absolute z-10 px-2.5 py-1 rounded-md border text-xs font-medium shadow-md whitespace-nowrap"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
            left: Math.min(size.width - 170, Math.max(12, hoveredInfo.x + 14)),
            top: Math.max(12, hoveredInfo.y - 32),
          }}
        >
          {hoveredInfo.name}
        </div>
      )}

      {/* GPS Status Banner */}
      {gpsStatus && (
        <div
          className={`absolute top-16 z-20 px-3 py-2 rounded-xl border text-xs shadow-lg ${
            isRtl ? 'right-3' : 'left-3'
          }`}
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          {gpsStatus}
        </div>
      )}

      {/* Scale Bar Only (Bottom Coordinates & 234 Bar Removed as Requested) */}
      {preferences.mapScaleBar && (
        <div
          className={`absolute bottom-3 z-10 pointer-events-none ${
            isRtl ? 'right-3' : 'left-3'
          }`}
        >
          <div
            className="backdrop-blur-sm border rounded-lg px-2.5 py-1.5"
            style={{
              backgroundColor: 'var(--ui-surface)',
              borderColor: 'var(--ui-border)',
              color: 'var(--ui-text)',
            }}
          >
            <div className="text-[11px] font-mono leading-none mb-1">
              {scaleBarData.km} {t.map.km}
            </div>
            <div
              className="h-1.5 border-x border-b"
              style={{ width: `${scaleBarData.px}px`, borderColor: 'var(--ui-text)' }}
            />
          </div>
        </div>
      )}

      {/* Feature Inspector Sheet (Strait / Ocean / Passage / Sea / Desert / Forest) */}
      {selectedFeature && (
        <div
          className={`absolute bottom-3 z-30 backdrop-blur-md border rounded-2xl shadow-2xl p-4 max-h-[68vh] overflow-y-auto left-3 right-3 sm:w-96 ${
            isRtl ? 'sm:right-auto' : 'sm:left-auto'
          }`}
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--ui-surface-2)' }}
              >
                <Waves className="w-5 h-5" style={{ color: FEATURE_COLORS[selectedFeature.category] }} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold" style={{ color: FEATURE_COLORS[selectedFeature.category] }}>
                  {t.features[selectedFeature.category]}
                </div>
                <h3 className="text-base font-semibold truncate">
                  {uiLang === 'ar' ? selectedFeature.nameAr : selectedFeature.nameEn}
                </h3>
                <p className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                  {uiLang === 'ar' ? selectedFeature.regionAr : selectedFeature.regionEn}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedFeature(null)}
              className="p-1.5 rounded-md opacity-75 hover:opacity-100"
              aria-label={t.quiz.close}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
            {uiLang === 'ar' ? selectedFeature.descriptionAr : selectedFeature.descriptionEn}
          </p>

          <div
            className="mt-3 pt-3 border-t grid grid-cols-2 gap-2.5 text-xs"
            style={{ borderColor: 'var(--ui-border)' }}
          >
            <div>
              <div style={{ color: 'var(--ui-muted)' }}>{t.features.metrics}</div>
              <div className="font-medium mt-0.5">
                {uiLang === 'ar' ? selectedFeature.metricAr : selectedFeature.metricEn}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--ui-muted)' }}>{t.search.coordinates}</div>
              <div className="font-mono mt-0.5" dir="ltr">
                {selectedFeature.lat.toFixed(2)}°, {selectedFeature.lng.toFixed(2)}°
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--ui-border)' }}>
            <button
              type="button"
              onClick={() =>
                flyToCoordinates(
                  selectedFeature.lng,
                  selectedFeature.lat,
                  selectedFeature.category === 'ocean' ? 2.6 : 6.2
                )
              }
              className="w-full py-2.5 px-4 text-xs font-semibold rounded-xl transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              {t.map.centerMap}
            </button>
          </div>
        </div>
      )}

      {/* Historical Dominion / Territory Highlights Sheet */}
      {activeHighlights && !selectedCountry && !selectedCity && !selectedState && !selectedFeature && !selectedSite && (
        <div
          className={`absolute bottom-3 z-30 backdrop-blur-md border rounded-2xl shadow-2xl p-3.5 max-h-[42vh] overflow-y-auto left-3 right-3 sm:w-96 ${
            isRtl ? 'sm:right-auto' : 'sm:left-auto'
          }`}
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Crown className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-amber-400">
                  {t.civilizations.territoriesOnMap}
                </div>
                <h3 className="text-sm font-bold truncate">{activeHighlights.label}</h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveHighlights(null)}
              className="p-1.5 rounded-md opacity-75 hover:opacity-100"
              aria-label={t.quiz.close}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {activeHighlights.points.map((hp, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => flyToCoordinates(hp.lng, hp.lat, 5.2)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-border)',
                  color: 'var(--ui-accent)',
                }}
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span>{hp.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Archaeological Site Inspector Sheet */}
      {selectedSite && (
        <div
          className={`absolute bottom-3 z-30 backdrop-blur-md border rounded-2xl shadow-2xl p-4 max-h-[68vh] overflow-y-auto left-3 right-3 sm:w-96 ${
            isRtl ? 'sm:right-auto' : 'sm:left-auto'
          }`}
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className={`fi fi-${selectedSite.countryIso2} text-2xl rounded-xs shrink-0`} />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-amber-400">
                  {t.heritage.archaeologicalSites}
                </div>
                <h3 className="text-base font-semibold truncate">
                  {uiLang === 'ar' ? selectedSite.nameAr : selectedSite.nameEn}
                </h3>
                <p className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                  {uiLang === 'ar' ? selectedSite.eraAr : selectedSite.eraEn}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSite(null)}
              className="p-1.5 rounded-md opacity-75 hover:opacity-100"
              aria-label={t.quiz.close}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3">
            <HeritageMediaBanner
              siteId={selectedSite.id}
              countryIso2={selectedSite.countryIso2}
              title={uiLang === 'ar' ? selectedSite.nameAr : selectedSite.nameEn}
              subtitle={uiLang === 'ar' ? selectedSite.eraAr : selectedSite.eraEn}
              variant="hero"
              uiLang={uiLang}
            />
          </div>

          <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
            {uiLang === 'ar' ? selectedSite.descriptionAr : selectedSite.descriptionEn}
          </p>

          <div
            className="mt-3 pt-3 border-t space-y-2.5 text-xs"
            style={{ borderColor: 'var(--ui-border)' }}
          >
            <div>
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ui-accent)' }}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.heritage.foundedBy}</span>
              </div>
              <div className="mt-0.5">
                {uiLang === 'ar' ? selectedSite.foundedByAr : selectedSite.foundedByEn}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                <Crown className="w-3.5 h-3.5" />
                <span>{t.heritage.ancientRulers}</span>
              </div>
              <div className="mt-0.5">
                {uiLang === 'ar' ? selectedSite.ancientRulersAr : selectedSite.ancientRulersEn}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t flex gap-2" style={{ borderColor: 'var(--ui-border)' }}>
            <button
              type="button"
              onClick={() => flyToCoordinates(selectedSite.lng, selectedSite.lat, 7.2)}
              className="flex-1 py-2.5 px-4 text-xs font-semibold rounded-xl transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              {t.map.centerMap}
            </button>
          </div>
        </div>
      )}

      {/* Selected Country / Territory / City / State Inspector Sheet */}
      {inspectorCountry && (
        <div
          className={`absolute bottom-3 z-30 backdrop-blur-md border rounded-2xl shadow-2xl p-4 max-h-[68vh] overflow-y-auto left-3 right-3 sm:w-96 ${
            isRtl ? 'sm:right-auto' : 'sm:left-auto'
          }`}
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {inspectorCountry.iso2 ? (
                <span className={`fi fi-${inspectorCountry.iso2} text-2xl rounded-xs shrink-0`} />
              ) : (
                <MapPin className="w-6 h-6 shrink-0" style={{ color: 'var(--ui-accent)' }} />
              )}
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">
                  {selectedCity
                    ? selectedCity.names[preferences.mapLanguage] || selectedCity.name
                    : selectedState
                      ? uiLang === 'ar'
                        ? selectedState.nameAr
                        : selectedState.name
                      : inspectorCountry.names[preferences.mapLanguage] || inspectorCountry.name}
                </h3>
                <p className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                  {selectedCity
                    ? `${selectedCity.stateName} · ${inspectorCountry.names[preferences.mapLanguage]}`
                    : selectedState
                      ? `${uiLang === 'ar' ? selectedState.typeAr : selectedState.type} · ${
                          inspectorCountry.names[preferences.mapLanguage]
                        }`
                      : `${
                          uiLang === 'ar'
                            ? CONTINENT_AR[inspectorCountry.continent]
                            : inspectorCountry.continent
                        } · ${t.search.capital}: ${
                          inspectorCountry.capitalLocalized[preferences.mapLanguage]
                        }`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeAllInspectors}
              className="p-1.5 rounded-md opacity-75 hover:opacity-100"
              aria-label={t.quiz.close}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {inspectorCountry.isTerritory && inspectorCountry.parentCountry && (
            <p className="mt-2 text-xs font-medium" style={{ color: 'var(--ui-accent)' }}>
              {t.search.dependentTerritory} · {t.search.belongsTo}{' '}
              {inspectorCountry.parentCountry[uiLang]}
            </p>
          )}

          {inspectorWiki && !selectedCity && !selectedState && (
            <p className="mt-1.5 text-[11px] font-medium" style={{ color: 'var(--ui-muted)' }}>
              {uiLang === 'ar' ? inspectorWiki.officialNameAr : inspectorWiki.officialNameEn}
            </p>
          )}

          <p className="mt-2.5 text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
            {inspectorWiki && !selectedCity && !selectedState
              ? uiLang === 'ar'
                ? inspectorWiki.leadAr
                : inspectorWiki.leadEn
              : inspectorCountry.summary[uiLang]}
          </p>

          <div
            className="mt-3 grid grid-cols-2 gap-2.5 text-xs border-t pt-3"
            style={{ borderColor: 'var(--ui-border)' }}
          >
            <div>
              <div style={{ color: 'var(--ui-muted)' }}>{t.search.population}</div>
              <div className="font-mono font-medium mt-0.5">
                {selectedCity
                  ? formatPopulation(selectedCity.population, uiLang)
                  : selectedState
                    ? formatPopulation(selectedState.population, uiLang)
                    : formatPopulation(inspectorCountry.population, uiLang)}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--ui-muted)' }}>
                {selectedCity ? t.search.elevation : t.search.area}
              </div>
              <div className="font-mono font-medium mt-0.5">
                {selectedCity
                  ? `${selectedCity.elevationM} m`
                  : selectedState
                    ? formatArea(selectedState.areaKm2, uiLang)
                    : formatArea(inspectorCountry.areaKm2, uiLang)}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--ui-muted)' }}>{t.search.callingCode}</div>
              <div className="font-mono font-medium mt-0.5" dir="ltr">
                {inspectorCountry.callingCode}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--ui-muted)' }}>{t.search.coordinates}</div>
              <div className="font-mono font-medium mt-0.5" dir="ltr">
                {(selectedCity?.lat ?? selectedState?.lat ?? inspectorCountry.lat).toFixed(2)}°,{' '}
                {(selectedCity?.lng ?? selectedState?.lng ?? inspectorCountry.lng).toFixed(2)}°
              </div>
            </div>
            {inspectorWiki && (
              <>
                <div>
                  <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.currency}</div>
                  <div className="font-medium mt-0.5">
                    {uiLang === 'ar' ? inspectorWiki.currencyAr : inspectorWiki.currencyEn}
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.languages}</div>
                  <div className="font-medium mt-0.5">
                    {uiLang === 'ar' ? inspectorWiki.languagesAr : inspectorWiki.languagesEn}
                  </div>
                </div>
                <div className="col-span-2">
                  <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.headOfState}</div>
                  <div className="font-semibold mt-0.5">
                    {uiLang === 'ar' ? inspectorWiki.headOfStateAr : inspectorWiki.headOfStateEn}
                  </div>
                </div>
                <div className="col-span-2">
                  <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.government}</div>
                  <div className="font-medium mt-0.5">
                    {uiLang === 'ar' ? inspectorWiki.governmentAr : inspectorWiki.governmentEn}
                  </div>
                </div>
                <div className="col-span-2">
                  <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.headOfGov}</div>
                  <div className="font-medium mt-0.5">
                    {uiLang === 'ar' ? inspectorWiki.headOfGovAr : inspectorWiki.headOfGovEn}
                  </div>
                </div>
                {inspectorWiki.ministers.length > 0 && (
                  <div className="col-span-2 space-y-1">
                    <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.cabinetMinisters}</div>
                    <div className="space-y-1">
                      {inspectorWiki.ministers.slice(0, 3).map((min, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 text-[11px] px-2.5 py-1.5 rounded-lg border"
                          style={{
                            backgroundColor: 'var(--ui-surface-2)',
                            borderColor: 'var(--ui-border)',
                          }}
                        >
                          <span style={{ color: 'var(--ui-muted)' }}>
                            {uiLang === 'ar' ? min.roleAr : min.roleEn}
                          </span>
                          <span className="font-medium text-end">
                            {uiLang === 'ar' ? min.nameAr : min.nameEn}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {inspectorWiki.transcontinental && (
                  <div className="col-span-2">
                    <div className="flex items-center gap-1" style={{ color: 'var(--ui-muted)' }}>
                      <Globe2 className="w-3.5 h-3.5" style={{ color: 'var(--ui-accent)' }} />
                      <span>{t.wiki.continentsSpanned}</span>
                    </div>
                    <div className="font-medium mt-0.5" style={{ color: 'var(--ui-accent)' }}>
                      {uiLang === 'ar'
                        ? inspectorWiki.transcontinental.continentsAr
                        : inspectorWiki.transcontinental.continentsEn}
                    </div>
                  </div>
                )}
              </>
            )}
            {inspectorFifa && (
              <div className="col-span-2">
                <div className="flex items-center gap-1" style={{ color: 'var(--ui-muted)' }}>
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.wiki.fifaRanking}</span>
                </div>
                <div className="font-medium mt-0.5">
                  {inspectorFifa.rank !== null
                    ? `#${inspectorFifa.rank} (${inspectorFifa.points} ${t.wiki.fifaPoints} · ${
                        uiLang === 'ar'
                          ? inspectorFifa.confederationAr
                          : inspectorFifa.confederationEn
                      })`
                    : t.wiki.fifaUnranked}
                </div>
              </div>
            )}
          </div>

          {/* Exact Land Borders */}
          <div
            className="mt-3 pt-3 border-t space-y-2 text-xs"
            style={{ borderColor: 'var(--ui-border)' }}
          >
            <div className="flex items-center justify-between font-medium" style={{ color: 'var(--ui-accent)' }}>
              <span className="flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5" />
                <span>{t.wiki.landBorders}</span>
              </span>
              <span className="font-mono">{inspectorBorders.length}</span>
            </div>
            {inspectorBorders.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {inspectorBorders.map((b) => (
                  <button
                    key={b.iso2}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(b);
                      setSelectedCity(null);
                      setSelectedState(null);
                      setSelectedFeature(null);
                      setSelectedSite(null);
                      flyToCoordinates(
                        b.lng,
                        b.lat,
                        b.areaKm2 > 500_000 ? 3.8 : b.areaKm2 > 5_000 ? 6 : 8.5
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-lg border transition-colors hover:opacity-85"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-text)',
                    }}
                  >
                    <span className={`fi fi-${b.iso2} rounded-xs shrink-0`} />
                    <span>{b.names[preferences.mapLanguage] || b.name}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.noLandBorders}</div>
            )}
          </div>

          {/* Heritage, Founders & Ancient Rulers */}
          {inspectorHeritage && (
            <div
              className="mt-3 pt-3 border-t space-y-2.5 text-xs"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <HeritageMediaBanner
                siteId={`history-${inspectorCountry.iso2}`}
                countryIso2={inspectorCountry.iso2}
                title={inspectorCountry.names[preferences.searchLanguage] || inspectorCountry.name}
                subtitle={uiLang === 'ar' ? inspectorHeritage.sitesAr[0] : inspectorHeritage.sitesEn[0]}
                variant="hero"
                uiLang={uiLang}
              />
              <div>
                <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>{t.heritage.archaeologicalSites}</span>
                </div>
                <div className="mt-0.5" style={{ color: 'var(--ui-text)' }}>
                  {(uiLang === 'ar' ? inspectorHeritage.sitesAr : inspectorHeritage.sitesEn).join(' · ')}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ui-accent)' }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.heritage.foundedBy}</span>
                </div>
                <div className="mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                  {uiLang === 'ar' ? inspectorHeritage.foundedByAr : inspectorHeritage.foundedByEn}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                  <Crown className="w-3.5 h-3.5" />
                  <span>{t.heritage.ancientRulers}</span>
                </div>
                <div className="mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                  {uiLang === 'ar' ? inspectorHeritage.ancientRulersAr : inspectorHeritage.ancientRulersEn}
                </div>
              </div>
            </div>
          )}

          {/* Tourist Attractions */}
          {inspectorWiki && inspectorWiki.touristPlacesAr.length > 0 && (
            <div
              className="mt-3 pt-3 border-t space-y-1.5 text-xs"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ui-accent)' }}>
                <Camera className="w-3.5 h-3.5" />
                <span>{t.wiki.touristPlacesTitle}</span>
              </div>
              <div style={{ color: 'var(--ui-text)' }}>
                {(uiLang === 'ar'
                  ? inspectorWiki.touristPlacesAr
                  : inspectorWiki.touristPlacesEn
                )
                  .slice(0, 4)
                  .join(' · ')}
              </div>
            </div>
          )}

          {(inspectorCities.length > 0 || inspectorStates.length > 0) && (
            <div
              className="mt-3 pt-3 border-t space-y-2"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              {inspectorCities.length > 0 && (
                <div>
                  <div className="text-xs font-medium mb-1.5" style={{ color: 'var(--ui-accent)' }}>
                    {t.map.cities}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {inspectorCities.map((ct) => {
                      const active = selectedCity?.id === ct.id;
                      return (
                        <button
                          key={ct.id}
                          type="button"
                          onClick={() => {
                            setSelectedCity(ct);
                            setSelectedState(null);
                            flyToCoordinates(ct.lng, ct.lat, 8.5);
                          }}
                          className="px-2.5 py-1 text-xs rounded-lg border transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                            borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                            color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                          }}
                        >
                          {ct.names[preferences.mapLanguage] || ct.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {inspectorStates.length > 0 && (
                <div>
                  <div className="text-xs font-medium mb-1.5" style={{ color: 'var(--ui-accent)' }}>
                    {t.map.statesRegions}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {inspectorStates.map((st) => {
                      const active = selectedState?.id === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            setSelectedState(st);
                            setSelectedCity(null);
                            flyToCoordinates(st.lng, st.lat, 6.5);
                          }}
                          className="px-2.5 py-1 text-xs rounded-lg border transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                            borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                            color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                          }}
                        >
                          {uiLang === 'ar' ? st.nameAr : st.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          <div
            className="mt-4 pt-3 border-t flex flex-wrap items-center gap-2"
            style={{ borderColor: 'var(--ui-border)' }}
          >
            {onOpenWiki && (
              <button
                type="button"
                onClick={() => onOpenWiki(inspectorCountry.iso2)}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-opacity hover:opacity-90 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--ui-accent)',
                  color: 'var(--ui-accent-contrast)',
                }}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{t.wiki.readOfflineWiki}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                flyToCoordinates(
                  selectedCity?.lng ?? selectedState?.lng ?? inspectorCountry.lng,
                  selectedCity?.lat ?? selectedState?.lat ?? inspectorCountry.lat,
                  selectedCity
                    ? 9
                    : selectedState
                      ? 6.5
                      : inspectorCountry.areaKm2 > 500_000
                        ? 3.8
                        : inspectorCountry.areaKm2 > 5_000
                          ? 6
                          : 8.5
                )
              }
              className="px-3.5 py-2 text-xs font-medium rounded-xl border transition-opacity hover:opacity-80 whitespace-nowrap"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
            >
              {t.map.centerMap}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
