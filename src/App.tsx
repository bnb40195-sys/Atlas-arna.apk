import React, { Component, ErrorInfo, ReactNode, Suspense, lazy, useEffect, useState } from 'react';
import {
  Check,
  Compass,
  Crown,
  Download,
  Globe2,
  Landmark,
  Languages,
  LayoutGrid,
  Map as MapIcon,
  Navigation,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  Trophy,
  Waves,
  X,
} from 'lucide-react';
import {
  AppView,
  AtlasPreferences,
  CustomMapColors,
  LanguageCode,
  MapLayerVisibility,
  MapTarget,
  MapTheme,
  QuizMode,
  QuizStats,
  SearchCategory,
} from './types/atlas';
import {
  COUNTRIES_DATA,
  STATES_DATA,
  CITIES_DATA,
  LANGUAGE_LABELS,
} from './data/atlasData';
import { GEO_FEATURES_DATA } from './data/geoFeatures';
import { ARCHAEOLOGICAL_SITES } from './data/heritageData';
import { UI_THEMES, getContrastTextForHex } from './data/uiTheme';
import { UI_STRINGS } from './data/i18n';
import { OfflineIndicator, PWAInstallButton } from './components/PWAComponents';
import { getCountryWikiArticle } from './data/wikiData';
import {
  COUNTRY_LAND_BORDERS,
  FIFA_WORLD_RANKINGS,
  TRANSCONTINENTAL_COUNTRIES,
} from './data/countryBordersAndFifa';

import { AtlasMap } from './components/AtlasMap';
import { CIVILIZATIONS_DATA } from './data/civilizationsData';
import { OFFICIAL_MEDIA_REGISTRY } from './data/officialMediaRegistry';
const SearchExploreView = lazy(() =>
  import('./components/SearchExploreView').then((m) => ({ default: m.SearchExploreView }))
);
const FeaturesView = lazy(() =>
  import('./components/FeaturesView').then((m) => ({ default: m.FeaturesView }))
);
const HeritageView = lazy(() =>
  import('./components/HeritageView').then((m) => ({ default: m.HeritageView }))
);
const CivilizationsView = lazy(() =>
  import('./components/CivilizationsView').then((m) => ({ default: m.CivilizationsView }))
);
const QuizView = lazy(() => import('./components/QuizView').then((m) => ({ default: m.QuizView })));
const CompassView = lazy(() =>
  import('./components/CompassView').then((m) => ({ default: m.CompassView }))
);
const PreferencesView = lazy(() =>
  import('./components/PreferencesView').then((m) => ({ default: m.PreferencesView }))
);

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Prevent blank white screen on runtime errors
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center p-6 text-center bg-[#0b1220] text-slate-100 gap-4">
          <div className="text-base font-semibold">حدث خطأ غير متوقع أثناء التحميل</div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl bg-teal-500 text-slate-950 text-sm font-semibold"
          >
            إعادة التحميل
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PREFS_KEY = 'tb_atlas_prefs_v3';
const STATS_KEY = 'tb_atlas_quiz_stats_v3';

const DEFAULT_PREFS: AtlasPreferences = {
  uiLanguage: 'ar',
  uiTheme: 'ocean',
  customUiAccent: '#14b8a6',
  fullScreenMode: false,
  mapLanguage: 'ar',
  searchLanguage: 'ar',
  wikipediaLanguage: 'ar',
  mapScaleBar: true,
  mapTheme: 'dark',
  customMapColors: {
    ocean: '#0d1524',
    land: '#1e293b',
    border: '#3b4c68',
    selected: '#14b8a6',
  },
  fontSize: 'medium',
  gpsEnabled: true,
  mapLayers: {
    straits: true,
    oceans: true,
    passages: true,
    seas: true,
    rivers: true,
    lakes: true,
    deserts: true,
    forests: true,
    heritage: true,
    islands: true,
  },
};

const DEFAULT_STATS: QuizStats = {
  bestScores: {
    country_to_flag: { bestPct: 0, gamesPlayed: 0, bestStreak: 0 },
    flag_to_country: { bestPct: 0, gamesPlayed: 0, bestStreak: 0 },
    country_to_capital: { bestPct: 0, gamesPlayed: 0, bestStreak: 0 },
    area: { bestPct: 0, gamesPlayed: 0, bestStreak: 0 },
    population: { bestPct: 0, gamesPlayed: 0, bestStreak: 0 },
    calling_codes: { bestPct: 0, gamesPlayed: 0, bestStreak: 0 },
  },
};

const SOVEREIGN_COUNT = COUNTRIES_DATA.filter((c) => !c.isTerritory).length;
const ISLANDS_COUNT = COUNTRIES_DATA.filter((c) => c.isTerritory).length;

export default function App() {
  const [view, setView] = useState<AppView>('map');
  const [searchInitialCategory, setSearchInitialCategory] = useState<SearchCategory>('menu');
  const [searchInitialCountryIso2, setSearchInitialCountryIso2] = useState<string | null>(null);
  const [searchMountKey, setSearchMountKey] = useState(0);
  const [mapTarget, setMapTarget] = useState<MapTarget | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [packsModalOpen, setPacksModalOpen] = useState(false);
  const [downloadedExport, setDownloadedExport] = useState(false);
  const [cachePhotosState, setCachePhotosState] = useState<{
    running: boolean;
    done: number;
    total: number;
    finished: boolean;
  }>({
    running: false,
    done: 0,
    total: Object.keys(OFFICIAL_MEDIA_REGISTRY).length,
    finished: false,
  });

  const [preferences, setPreferences] = useState<AtlasPreferences>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return DEFAULT_PREFS;
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_PREFS,
        ...parsed,
        customMapColors: {
          ...DEFAULT_PREFS.customMapColors,
          ...(parsed.customMapColors || {}),
        },
        mapLayers: {
          ...DEFAULT_PREFS.mapLayers,
          ...(parsed.mapLayers || {}),
        },
      };
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const [quizStats, setQuizStats] = useState<QuizStats>(() => {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      return raw ? { ...DEFAULT_STATS, ...JSON.parse(raw) } : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  });

  useEffect(() => {
    const theme = UI_THEMES[preferences.uiTheme] || UI_THEMES.ocean;
    const accent = preferences.customUiAccent || theme.defaultAccent;
    const accentContrast = getContrastTextForHex(accent);

    const root = document.documentElement;
    root.lang = preferences.uiLanguage;
    root.dir = preferences.uiLanguage === 'ar' ? 'rtl' : 'ltr';
    root.classList.toggle('dark', theme.isDark);
    root.style.colorScheme = theme.isDark ? 'dark' : 'light';

    root.style.setProperty('--ui-bg', theme.bg);
    root.style.setProperty('--ui-surface', theme.surface);
    root.style.setProperty('--ui-surface-2', theme.surface2);
    root.style.setProperty('--ui-hover', theme.hover);
    root.style.setProperty('--ui-border', theme.border);
    root.style.setProperty('--ui-text', theme.text);
    root.style.setProperty('--ui-muted', theme.muted);
    root.style.setProperty('--ui-accent', accent);
    root.style.setProperty('--ui-accent-contrast', accentContrast);
    root.style.backgroundColor = theme.bg;
    document.body.style.backgroundColor = theme.bg;

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme.bg);
    }
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaColorScheme) {
      metaColorScheme.setAttribute('content', theme.isDark ? 'dark' : 'light');
    }

    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(quizStats));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizStats]);

  const updatePreferences = (patch: Partial<AtlasPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  };

  const handleRecordQuizResult = (mode: QuizMode, pct: number, bestStreak: number) => {
    setQuizStats((prev) => {
      const curr = prev.bestScores[mode] || { bestPct: 0, gamesPlayed: 0, bestStreak: 0 };
      return {
        bestScores: {
          ...prev.bestScores,
          [mode]: {
            bestPct: Math.max(curr.bestPct, pct),
            gamesPlayed: curr.gamesPlayed + 1,
            bestStreak: Math.max(curr.bestStreak, bestStreak),
          },
        },
      };
    });
  };

  const handleResetQuizStats = () => {
    setQuizStats(DEFAULT_STATS);
  };

  const openSearchCategory = (category: SearchCategory) => {
    setSearchInitialCategory(category);
    setSearchInitialCountryIso2(null);
    setSearchMountKey((k) => k + 1);
    setView('search');
  };

  const openMapWithTarget = (target?: MapTarget) => {
    if (target) {
      setMapTarget(target);
    }
    setView('map');
  };

  const openCountryEncyclopedia = (iso2: string) => {
    const found = COUNTRIES_DATA.find((c) => c.iso2 === iso2);
    setSearchInitialCategory(found?.isTerritory ? 'islands' : 'countries');
    setSearchInitialCountryIso2(iso2);
    setSearchMountKey((k) => k + 1);
    setView('search');
  };

  const handleDownloadAtlasJson = () => {
    const payload = {
      app: 'أطلس الحضارات / Civilizations Atlas',
      exportedAt: new Date().toISOString(),
      countriesCount: SOVEREIGN_COUNT,
      dependentIslands: ISLANDS_COUNT,
      geoFeaturesCount: GEO_FEATURES_DATA.length,
      archaeologicalSitesCount: ARCHAEOLOGICAL_SITES.length,
      encyclopediaProfilesCount: COUNTRIES_DATA.length,
      countries: COUNTRIES_DATA,
      encyclopediaProfiles: COUNTRIES_DATA.map((c) => getCountryWikiArticle(c)),
      landBorders: COUNTRY_LAND_BORDERS,
      transcontinentalCountries: TRANSCONTINENTAL_COUNTRIES,
      fifaRankings: FIFA_WORLD_RANKINGS,
      geoFeatures: GEO_FEATURES_DATA,
      archaeologicalSites: ARCHAEOLOGICAL_SITES,
      civilizationsAndEmpires: CIVILIZATIONS_DATA,
      states: STATES_DATA,
      cities: CITIES_DATA,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
      a.download = 'civilizations-atlas-data.json';
      a.click();
      URL.revokeObjectURL(url);
      setDownloadedExport(true);
      setTimeout(() => setDownloadedExport(false), 3000);
    };

  const handleCacheAllPhotos = async () => {
    if (cachePhotosState.running) return;
    const localPhotos = Object.keys(OFFICIAL_MEDIA_REGISTRY).map(
      (id) => `/media/official/${id.replace(/[^a-zA-Z0-9_-]/g, '_')}.webp`
    );
    const localVideos = [
      '/media/videos/doc-aqsa.mp4',
      '/media/videos/doc-giza.mp4',
      '/media/videos/doc-babylon.mp4',
      '/media/videos/doc-petra.mp4',
      '/media/videos/doc-alhambra.mp4',
      '/media/videos/doc-atlas.mp4',
    ];
    const urls = Array.from(new Set([...localPhotos, ...localVideos]));

    setCachePhotosState({
      running: true,
      done: 0,
      total: urls.length,
      finished: false,
    });

    if (typeof window === 'undefined' || !('caches' in window)) {
      setCachePhotosState({
        running: false,
        done: urls.length,
        total: urls.length,
        finished: true,
      });
      return;
    }

    try {
      const cache = await window.caches.open('atlas-official-media-v1');
      let completed = 0;
      let savedCount = 0;
      const batchSize = 12;
      for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        await Promise.all(
          batch.map(async (url) => {
            try {
              const existing = await cache.match(url);
              if (existing && existing.ok) {
                savedCount += 1;
              } else {
                const res = await fetch(url);
                if (res.ok) {
                  await cache.put(url, res);
                  savedCount += 1;
                }
              }
            } catch {
              // Ignore transient cache error
            } finally {
              completed += 1;
            }
          })
        );
        setCachePhotosState({
          running: true,
          done: completed,
          total: urls.length,
          finished: false,
        });
      }
      setCachePhotosState({
        running: false,
        done: savedCount,
        total: urls.length,
        finished: savedCount > 0,
      });
    } catch {
      setCachePhotosState((prev) => ({ ...prev, running: false }));
    }
  };

    const uiLang = preferences.uiLanguage;
    const t = UI_STRINGS[uiLang];
    const isRtl = uiLang === 'ar';

    const moduleCards = [
      {
        id: 'sovereign',
        title: uiLang === 'ar' ? `الدول (${SOVEREIGN_COUNT})` : `Countries (${SOVEREIGN_COUNT})`,
        desc: t.home.sovereignCardDesc,
        Icon: Globe2,
        color: '#14b8a6',
        onClick: () => openSearchCategory('countries'),
      },
      {
        id: 'islands',
        title: uiLang === 'ar' ? `الجزر والأقاليم (${ISLANDS_COUNT})` : `Islands & Territories (${ISLANDS_COUNT})`,
        desc: t.home.islandsCardDesc,
        Icon: Compass,
        color: '#38bdf8',
        onClick: () => openSearchCategory('islands'),
      },
      {
        id: 'features',
        title:
          uiLang === 'ar'
            ? `المضائق والمحيطات والأنهار والطبيعة (${GEO_FEATURES_DATA.length})`
            : `Straits, Oceans, Rivers & Nature (${GEO_FEATURES_DATA.length})`,
        desc: t.home.featuresCardDesc,
        Icon: Waves,
        color: '#0ea5e9',
        onClick: () => setView('features'),
      },
    {
      id: 'civilizations',
      title:
        uiLang === 'ar'
          ? `الحضارات والإمبراطوريات والخلافة والقبائل (${CIVILIZATIONS_DATA.length})`
          : `Civilizations, Empires, Caliphates & Tribes (${CIVILIZATIONS_DATA.length})`,
      desc: t.home.civilizationsCardDesc,
      Icon: Crown,
      color: '#eab308',
      onClick: () => setView('civilizations'),
    },
    {
      id: 'heritage',
      title: uiLang === 'ar' ? `${t.menu.heritage} (${SOVEREIGN_COUNT})` : `${t.menu.heritage} (${SOVEREIGN_COUNT})`,
      desc: t.home.heritageCardDesc,
      Icon: Landmark,
      color: '#f59e0b',
      onClick: () => setView('heritage'),
    },
    {
      id: 'quiz',
      title: t.menu.quiz,
      desc: t.home.quizCardDesc,
      Icon: Trophy,
      color: '#10b981',
      onClick: () => setView('quiz'),
    },
    {
      id: 'compass',
      title: t.menu.compass,
      desc: t.home.compassCardDesc,
      Icon: Navigation,
      color: '#38bdf8',
      onClick: () => setView('compass'),
    },
    {
      id: 'preferences',
      title: t.menu.preferences,
      desc: t.home.prefsCardDesc,
      Icon: Palette,
      color: '#8b5cf6',
      onClick: () => setView('preferences'),
    },
  ];

  const renderHomeDashboard = () => (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="flex flex-col h-full relative"
      style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)' }}
    >
      {/* Top Bar */}
      <header
        className="h-14 px-4 border-b flex items-center justify-between gap-2 shrink-0"
        style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/pwa-192x192.png"
            alt={t.appName}
            className="w-9 h-9 rounded-xl shrink-0 object-cover border"
            style={{ borderColor: 'var(--ui-border)' }}
          />
          <div className="min-w-0">
            <h1 className="text-base font-bold tracking-tight truncate">{t.appName}</h1>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0 relative">
          <PWAInstallButton uiLang={uiLang} compact />
          <button
            type="button"
            onClick={() => setPacksModalOpen(true)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-opacity hover:opacity-80"
            title={t.pwa.title}
            aria-label={t.pwa.title}
          >
            <Download className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setView('preferences')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-opacity hover:opacity-80"
            title={t.menu.preferences}
            aria-label={t.menu.preferences}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setLangMenuOpen((o) => !o)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-opacity hover:opacity-80"
            title={t.pwa.quickLang}
            aria-label={t.pwa.quickLang}
          >
            <Languages className="w-5 h-5" />
          </button>

          {langMenuOpen && (
            <div
              className={`absolute top-12 w-52 border rounded-xl shadow-2xl py-1.5 z-40 ${
                isRtl ? 'left-0' : 'right-0'
              }`}
              style={{
                backgroundColor: 'var(--ui-surface)',
                borderColor: 'var(--ui-border)',
              }}
            >
              <div className="px-3 py-1.5 text-xs" style={{ color: 'var(--ui-muted)' }}>
                {t.pwa.quickLang}
              </div>
              {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => {
                const active = preferences.mapLanguage === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      updatePreferences({
                        uiLanguage:
                          code === 'ar' ? 'ar' : code === 'en' ? 'en' : preferences.uiLanguage,
                        mapLanguage: code,
                        searchLanguage: code,
                        wikipediaLanguage: code,
                      });
                      setLangMenuOpen(false);
                    }}
                    className="w-full px-3 py-2 text-start text-sm flex items-center justify-between transition-opacity hover:opacity-80"
                    style={{
                      color: active ? 'var(--ui-accent)' : 'var(--ui-text)',
                    }}
                  >
                    <span>{LANGUAGE_LABELS[code].native}</span>
                    {active && <Check className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Scrollable Redesigned Home Dashboard */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Hero Card */}
        <section
          className="rounded-2xl border p-5 space-y-3.5"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
          }}
        >
          <div
            className="flex items-center gap-2 text-xs font-medium"
            style={{ color: 'var(--ui-accent)' }}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t.pwa.offlineReady}</span>
          </div>

          <h2 className="text-xl font-bold leading-snug">{t.home.heroTitle}</h2>
          <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
            {t.home.heroDesc}
          </p>

          <div className="pt-1 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setView('map')}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <MapIcon className="w-4 h-4 shrink-0" />
              <span>{t.home.openMapCta}</span>
            </button>
          </div>
        </section>

        {/* Atlas Modules Grid */}
        <section className="space-y-2.5 pb-4">
          <h3 className="text-xs font-semibold px-1" style={{ color: 'var(--ui-muted)' }}>
            {t.home.sectionsTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {moduleCards.map((card) => {
              const Icon = card.Icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={card.onClick}
                  className="rounded-2xl border p-4 text-start flex flex-col gap-2.5 min-h-[108px] transition-colors hover:opacity-95"
                  style={{
                    backgroundColor: 'var(--ui-surface)',
                    borderColor: 'var(--ui-border)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'var(--ui-surface-2)' }}
                    >
                      <Icon className="w-5 h-5" style={{ color: card.color }} />
                    </div>
                    <div className="text-sm font-semibold leading-snug">{card.title}</div>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
                    {card.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );

  const panelLoader = (
    <div
      className="flex-1 h-full flex items-center justify-center"
      style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-muted)' }}
    >
      <div className="w-7 h-7 rounded-full border-2 border-current border-t-transparent animate-spin" />
    </div>
  );

  const renderLeftPanel = () => {
    switch (view) {
      case 'search':
        return (
          <Suspense fallback={panelLoader}>
            <SearchExploreView
              key={searchMountKey}
              preferences={preferences}
              initialCategory={searchInitialCategory}
              initialCountryIso2={searchInitialCountryIso2}
              onBack={() => setView('home')}
              onOpenMap={openMapWithTarget}
            />
          </Suspense>
        );
      case 'features':
        return (
          <Suspense fallback={panelLoader}>
            <FeaturesView
              preferences={preferences}
              onBack={() => setView('home')}
              onOpenMap={openMapWithTarget}
            />
          </Suspense>
        );
      case 'heritage':
        return (
          <Suspense fallback={panelLoader}>
            <HeritageView
              preferences={preferences}
              onBack={() => setView('home')}
              onOpenMap={openMapWithTarget}
              onOpenCountry={openCountryEncyclopedia}
            />
          </Suspense>
        );
      case 'civilizations':
        return (
          <Suspense fallback={panelLoader}>
            <CivilizationsView
              preferences={preferences}
              onBack={() => setView('home')}
              onOpenMap={openMapWithTarget}
            />
          </Suspense>
        );
      case 'quiz':
        return (
          <Suspense fallback={panelLoader}>
            <QuizView
              preferences={preferences}
              quizStats={quizStats}
              onRecordResult={handleRecordQuizResult}
              onBack={() => setView('home')}
            />
          </Suspense>
        );
      case 'compass':
        return (
          <Suspense fallback={panelLoader}>
            <CompassView preferences={preferences} onBack={() => setView('home')} />
          </Suspense>
        );
      case 'preferences':
        return (
          <Suspense fallback={panelLoader}>
            <PreferencesView
              preferences={preferences}
              onUpdate={updatePreferences}
              onResetQuizStats={handleResetQuizStats}
              onBack={() => setView('home')}
              onTestLocationOnMap={() => setView('map')}
            />
          </Suspense>
        );
      case 'map':
      case 'home':
      default:
        return renderHomeDashboard();
    }
  };

  return (
    <AppErrorBoundary>
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="h-screen w-screen overflow-hidden flex"
        style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)' }}
      >
      <OfflineIndicator uiLang={uiLang} />

      <aside
        className={`h-full flex-col ${isRtl ? 'border-l' : 'border-r'} ${
          view === 'map'
            ? 'hidden lg:flex lg:w-[430px] xl:w-[470px] shrink-0'
            : 'flex w-full lg:w-[430px] xl:w-[470px] shrink-0'
        }`}
        style={{
          backgroundColor: 'var(--ui-bg)',
          borderColor: 'var(--ui-border)',
        }}
      >
        {renderLeftPanel()}
      </aside>

      <main
        className={`flex-1 h-full flex-col relative ${
          view === 'map' ? 'flex' : 'hidden lg:flex'
        }`}
      >
        <header
          className="lg:hidden h-14 px-3 border-b flex items-center justify-between shrink-0"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border)',
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt={t.appName}
              className="w-8 h-8 rounded-lg shrink-0 object-cover"
            />
            <h1 className="text-base font-bold tracking-tight truncate">{t.mapTitle}</h1>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setView('compass')}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border transition-opacity hover:opacity-85"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-accent)',
              }}
              title={t.menu.compass}
              aria-label={t.menu.compass}
            >
              <Navigation className="w-4 h-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => setView('home')}
              className="min-h-[40px] px-2.5 rounded-xl border flex items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-85"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
              aria-label={t.home.sectionsTitle}
            >
              <LayoutGrid className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-accent)' }} />
              <span>{uiLang === 'ar' ? 'الأقسام' : 'Sections'}</span>
            </button>
            <button
              type="button"
              onClick={() => setView('preferences')}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
              aria-label={t.menu.preferences}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 relative">
          <AtlasMap
            preferences={preferences}
            mapTarget={mapTarget}
            onClearTarget={() => setMapTarget(null)}
            onUpdateTheme={(theme: MapTheme) => updatePreferences({ mapTheme: theme })}
            onUpdateCustomColors={(colors: CustomMapColors) =>
              updatePreferences({ mapTheme: 'custom', customMapColors: colors })
            }
            onUpdateLayers={(layers: MapLayerVisibility) => updatePreferences({ mapLayers: layers })}
            onSelectTarget={(target: MapTarget) => setMapTarget(target)}
            onOpenWiki={(iso2) => openCountryEncyclopedia(iso2)}
          />
        </div>
      </main>

      {/* Offline Data & Export Modal */}
      {packsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4"
            style={{
              backgroundColor: 'var(--ui-surface)',
              borderColor: 'var(--ui-border)',
              color: 'var(--ui-text)',
            }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{t.pwa.title}</h3>
              <button
                type="button"
                onClick={() => setPacksModalOpen(false)}
                className="p-1 opacity-75 hover:opacity-100"
                aria-label={t.quiz.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
              {t.pwa.offlinePackDesc}
            </p>
            <div
              className="divide-y border rounded-xl overflow-hidden text-xs"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
              }}
            >
              <div className="px-3.5 py-2.5 flex justify-between">
                <span style={{ color: 'var(--ui-muted)' }}>{t.pwa.vectorReady}</span>
                <span className="font-mono font-semibold" style={{ color: 'var(--ui-accent)' }}>
                  {t.pwa.ready}
                </span>
              </div>
              <div
                className="px-3.5 py-2.5 flex justify-between"
                style={{ borderColor: 'var(--ui-border)' }}
              >
                <span style={{ color: 'var(--ui-muted)' }}>{t.pwa.countriesCount}</span>
                <span className="font-mono">{SOVEREIGN_COUNT}</span>
              </div>
              <div
                className="px-3.5 py-2.5 flex justify-between"
                style={{ borderColor: 'var(--ui-border)' }}
              >
                <span style={{ color: 'var(--ui-muted)' }}>{t.pwa.islandsCount}</span>
                <span className="font-mono">{ISLANDS_COUNT}</span>
              </div>
              <div
                className="px-3.5 py-2.5 flex justify-between"
                style={{ borderColor: 'var(--ui-border)' }}
              >
                <span style={{ color: 'var(--ui-muted)' }}>{t.pwa.featuresCount}</span>
                <span className="font-mono">{GEO_FEATURES_DATA.length}</span>
              </div>
              <div
                className="px-3.5 py-2.5 flex justify-between"
                style={{ borderColor: 'var(--ui-border)' }}
              >
                <span style={{ color: 'var(--ui-muted)' }}>{t.pwa.heritageCount}</span>
                <span className="font-mono">{ARCHAEOLOGICAL_SITES.length}</span>
              </div>
              <div
                className="px-3.5 py-2.5 flex justify-between"
                style={{ borderColor: 'var(--ui-border)' }}
              >
                <span style={{ color: 'var(--ui-muted)' }}>{t.pwa.wikiCount}</span>
                <span className="font-mono">{COUNTRIES_DATA.length}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleCacheAllPhotos}
                disabled={cachePhotosState.running}
                className="w-full py-2.5 px-4 border text-sm font-semibold rounded-xl transition-opacity hover:opacity-90 flex items-center justify-between gap-2 disabled:opacity-70"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-accent)',
                  color: 'var(--ui-text)',
                }}
              >
                <span className="truncate">
                  {cachePhotosState.running
                    ? t.pwa.cachingPhotos
                    : cachePhotosState.finished
                      ? t.pwa.photosCached
                      : t.pwa.cacheAllPhotos}
                </span>
                <span className="text-xs font-mono shrink-0" style={{ color: 'var(--ui-accent)' }}>
                  {cachePhotosState.done}/{cachePhotosState.total}
                </span>
              </button>

              {cachePhotosState.running && (
                <div
                  className="h-1.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--ui-surface-2)' }}
                >
                  <div
                    className="h-full transition-all duration-200"
                    style={{
                      width: `${Math.round(
                        (cachePhotosState.done / Math.max(1, cachePhotosState.total)) * 100
                      )}%`,
                      backgroundColor: 'var(--ui-accent)',
                    }}
                  />
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleDownloadAtlasJson}
                className="flex-1 py-2.5 px-4 text-sm font-semibold rounded-xl transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--ui-accent)',
                  color: 'var(--ui-accent-contrast)',
                }}
              >
                {downloadedExport ? t.pwa.exported : t.pwa.exportJson}
              </button>
              <button
                type="button"
                onClick={() => setPacksModalOpen(false)}
                className="py-2.5 px-4 border text-sm font-medium rounded-xl transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-border)',
                  color: 'var(--ui-text)',
                }}
              >
                {t.quiz.close}
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </AppErrorBoundary>
  );
}
