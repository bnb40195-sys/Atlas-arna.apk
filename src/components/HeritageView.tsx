import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Crown,
  Landmark,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ArchaeologicalSiteRecord,
  AtlasPreferences,
  Continent,
  CountryRecord,
  MapTarget,
} from '../types/atlas';
import { COUNTRIES_DATA } from '../data/atlasData';
import { ARCHAEOLOGICAL_SITES, getCountryHeritage } from '../data/heritageData';
import { getCountryTouristPlaces } from '../data/countryTourism';
import { CONTINENT_AR, UI_STRINGS } from '../data/i18n';
import { HeritageMediaBanner } from './HeritageMediaBanner';
import { IntroVideoPlayer } from './IntroVideoPlayer';

interface HeritageViewProps {
  preferences: AtlasPreferences;
  onBack: () => void;
  onOpenMap: (target: MapTarget) => void;
  onOpenCountry?: (iso2: string) => void;
}

type HeritageTab = 'sites' | 'tourism' | 'countries';

const CONTINENTS: Continent[] = [
  'Asia',
  'Europe',
  'Africa',
  'North America',
  'South America',
  'Oceania',
];

export const HeritageView: React.FC<HeritageViewProps> = ({
  preferences,
  onBack,
  onOpenMap,
  onOpenCountry,
}) => {
  const [tab, setTab] = useState<HeritageTab>('sites');
  const [query, setQuery] = useState('');
  const [continentFilter, setContinentFilter] = useState<'all' | Continent>('all');
  const [selectedSite, setSelectedSite] = useState<ArchaeologicalSiteRecord | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryRecord | null>(null);

  const uiLang = preferences.uiLanguage;
  const searchLang = preferences.searchLanguage;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const countryByIso2 = useMemo(() => {
    const map = new Map<string, CountryRecord>();
    for (const c of COUNTRIES_DATA) map.set(c.iso2, c);
    return map;
  }, []);

  const sovereignCountries = useMemo(
    () => COUNTRIES_DATA.filter((c) => !c.isTerritory),
    []
  );

  const filteredSites = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHAEOLOGICAL_SITES.filter((s) => {
      const c = countryByIso2.get(s.countryIso2);
      if (continentFilter !== 'all' && c && c.continent !== continentFilter) {
        return false;
      }
      if (!q) return true;
      return (
        s.nameAr.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.foundedByAr.toLowerCase().includes(q) ||
        s.foundedByEn.toLowerCase().includes(q) ||
        s.ancientRulersAr.toLowerCase().includes(q) ||
        s.ancientRulersEn.toLowerCase().includes(q) ||
        (c?.names.ar.toLowerCase().includes(q) ?? false) ||
        (c?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, continentFilter, countryByIso2]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = sovereignCountries.filter((c) => {
      if (continentFilter !== 'all' && c.continent !== continentFilter) {
        return false;
      }
      if (!q) return true;
      const h = getCountryHeritage(c);
      const places = getCountryTouristPlaces(c);
      return (
        c.name.toLowerCase().includes(q) ||
        c.names.ar.toLowerCase().includes(q) ||
        (c.names[searchLang] || '').toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.capitalLocalized.ar.toLowerCase().includes(q) ||
        h.foundedByAr.toLowerCase().includes(q) ||
        h.foundedByEn.toLowerCase().includes(q) ||
        h.ancientRulersAr.toLowerCase().includes(q) ||
        h.ancientRulersEn.toLowerCase().includes(q) ||
        h.sitesAr.some((st) => st.toLowerCase().includes(q)) ||
        h.sitesEn.some((st) => st.toLowerCase().includes(q)) ||
        places.ar.some((p) => p.toLowerCase().includes(q)) ||
        places.en.some((p) => p.toLowerCase().includes(q))
      );
    });
    return [...list].sort((a, b) =>
      (a.names[searchLang] || a.name).localeCompare(b.names[searchLang] || b.name, searchLang)
    );
  }, [sovereignCountries, query, continentFilter, searchLang]);

  const locateSite = (site: ArchaeologicalSiteRecord) => {
    onOpenMap({
      type: 'heritage',
      label: uiLang === 'ar' ? site.nameAr : site.nameEn,
      lat: site.lat,
      lng: site.lng,
      zoom: 6.2,
      countryIso2: site.countryIso2,
      siteId: site.id,
    });
  };

  const locateCountry = (c: CountryRecord) => {
    onOpenMap({
      type: 'country',
      label: c.names[preferences.mapLanguage] || c.name,
      lat: c.lat,
      lng: c.lng,
      zoom: c.areaKm2 > 2_000_000 ? 2.6 : c.areaKm2 > 150_000 ? 4.4 : c.areaKm2 > 5_000 ? 6.5 : 8.5,
      countryIso2: c.iso2,
      countryIsoNumeric: c.isoNumeric,
    });
  };

  const continentLabel = (cont: 'all' | Continent) => {
    if (cont === 'all') {
      return uiLang === 'ar' ? 'كل القارات' : 'All Continents';
    }
    return uiLang === 'ar' ? CONTINENT_AR[cont] : cont;
  };

  const headerTitle = selectedSite
    ? uiLang === 'ar'
      ? selectedSite.nameAr
      : selectedSite.nameEn
    : selectedCountry
      ? selectedCountry.names[searchLang] || selectedCountry.name
      : t.heritage.title;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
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
            onClick={() => {
              if (selectedSite) {
                setSelectedSite(null);
              } else if (selectedCountry) {
                setSelectedCountry(null);
              } else {
                onBack();
              }
            }}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            aria-label="Back"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold truncate px-1">{headerTitle}</h1>
        </div>
        <span className="text-xs font-mono tabular-nums px-3 shrink-0" style={{ color: 'var(--ui-muted)' }}>
          {tab === 'sites' ? filteredSites.length : filteredCountries.length}
        </span>
      </header>

      {!selectedSite && !selectedCountry && (
        <div
          className="p-3 border-b space-y-2.5 shrink-0"
          style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
        >
          <div
            className="flex items-center border rounded-xl px-3 h-11 gap-2.5"
            style={{ backgroundColor: 'var(--ui-surface-2)', borderColor: 'var(--ui-border)' }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.heritage.searchPlaceholder}
              className="w-full bg-transparent text-sm focus:outline-none"
              style={{ color: 'var(--ui-text)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1"
                style={{ color: 'var(--ui-muted)' }}
                aria-label="Clear"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            className="grid grid-cols-3 gap-1 p-1 rounded-xl border"
            style={{ backgroundColor: 'var(--ui-surface-2)', borderColor: 'var(--ui-border)' }}
          >
            <button
              type="button"
              onClick={() => setTab('sites')}
              className="py-2 px-1.5 text-[11px] sm:text-xs font-semibold rounded-lg truncate transition-colors"
              style={{
                backgroundColor: tab === 'sites' ? 'var(--ui-accent)' : 'transparent',
                color: tab === 'sites' ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
              }}
            >
              {t.heritage.sitesTab} ({ARCHAEOLOGICAL_SITES.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('tourism')}
              className="py-2 px-1.5 text-[11px] sm:text-xs font-semibold rounded-lg truncate transition-colors"
              style={{
                backgroundColor: tab === 'tourism' ? 'var(--ui-accent)' : 'transparent',
                color: tab === 'tourism' ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
              }}
            >
              {t.heritage.tourismTab}
            </button>
            <button
              type="button"
              onClick={() => setTab('countries')}
              className="py-2 px-1.5 text-[11px] sm:text-xs font-semibold rounded-lg truncate transition-colors"
              style={{
                backgroundColor: tab === 'countries' ? 'var(--ui-accent)' : 'transparent',
                color: tab === 'countries' ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
              }}
            >
              {t.heritage.countriesTab}
            </button>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {(['all', ...CONTINENTS] as const).map((cont) => {
              const active = continentFilter === cont;
              return (
                <button
                  key={cont}
                  type="button"
                  onClick={() => setContinentFilter(cont)}
                  className="px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                    borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                    color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                  }}
                >
                  {continentLabel(cont)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {selectedSite && (
          <div className="p-4 sm:p-5 space-y-5">
            {(() => {
              const parent = countryByIso2.get(selectedSite.countryIso2);
              const parentPlaces = parent ? getCountryTouristPlaces(parent) : null;
              const parentPlacesList = parentPlaces
                ? uiLang === 'ar'
                  ? parentPlaces.ar
                  : parentPlaces.en
                : [];
              return (
                <>
                  <HeritageMediaBanner
                    siteId={selectedSite.id}
                    countryIso2={selectedSite.countryIso2}
                    title={uiLang === 'ar' ? selectedSite.nameAr : selectedSite.nameEn}
                    subtitle={`${parent ? parent.names[searchLang] || parent.name : ''} · ${
                      uiLang === 'ar' ? selectedSite.eraAr : selectedSite.eraEn
                    }`}
                    variant="hero"
                    uiLang={uiLang}
                  />

                  <div className="flex items-start gap-3">
                    {parent && (
                      <span className={`fi fi-${parent.iso2} text-3xl rounded-xs shrink-0 mt-0.5`} />
                    )}
                    <div className="min-w-0">
                      <h2 className="text-xl font-bold">
                        {uiLang === 'ar' ? selectedSite.nameAr : selectedSite.nameEn}
                      </h2>
                      <p className="text-xs mt-1" style={{ color: 'var(--ui-muted)' }}>
                        {parent ? parent.names[searchLang] || parent.name : ''} ·{' '}
                        {uiLang === 'ar' ? selectedSite.eraAr : selectedSite.eraEn}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed">
                    {uiLang === 'ar' ? selectedSite.descriptionAr : selectedSite.descriptionEn}
                  </p>

                  <IntroVideoPlayer
                    title={uiLang === 'ar' ? selectedSite.nameAr : selectedSite.nameEn}
                    subtitle={uiLang === 'ar' ? selectedSite.eraAr : selectedSite.eraEn}
                    siteId={selectedSite.id}
                    countryIso2={selectedSite.countryIso2}
                    uiLang={uiLang}
                    chapters={[
                      {
                        title: uiLang === 'ar' ? 'التعريف بالموقع الأثري' : 'Site Overview',
                        caption: uiLang === 'ar' ? selectedSite.descriptionAr : selectedSite.descriptionEn,
                        durationSec: 12,
                      },
                      {
                        title: uiLang === 'ar' ? 'المؤسسون والحقبة' : 'Founders & Era',
                        caption: uiLang === 'ar'
                          ? `${selectedSite.eraAr}. أسّسه: ${selectedSite.foundedByAr}`
                          : `${selectedSite.eraEn}. Founded by: ${selectedSite.foundedByEn}`,
                        durationSec: 12,
                      },
                      {
                        title: uiLang === 'ar' ? 'الحكام والإمبراطوريات' : 'Ancient Rulers & Empires',
                        caption: uiLang === 'ar' ? selectedSite.ancientRulersAr : selectedSite.ancientRulersEn,
                        durationSec: 12,
                      },
                      ...(parentPlacesList.length > 0
                        ? [
                            {
                              title: uiLang === 'ar' ? 'أبرز المعالم السياحية القريبة' : 'Nearby Tourist Landmarks',
                              caption: parentPlacesList.join(uiLang === 'ar' ? '، ' : ', '),
                              durationSec: 12,
                            },
                          ]
                        : []),
                    ]}
                  />

                  <div
                    className="space-y-4 border-y py-4"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold mb-1" style={{ color: 'var(--ui-accent)' }}>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t.heritage.foundedBy}</span>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {uiLang === 'ar' ? selectedSite.foundedByAr : selectedSite.foundedByEn}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold mb-1" style={{ color: 'var(--ui-accent)' }}>
                        <Crown className="w-3.5 h-3.5" />
                        <span>{t.heritage.ancientRulers}</span>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {uiLang === 'ar' ? selectedSite.ancientRulersAr : selectedSite.ancientRulersEn}
                      </p>
                    </div>

                    {parentPlacesList.length > 0 && (
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold mb-1.5" style={{ color: 'var(--ui-accent)' }}>
                          <Camera className="w-3.5 h-3.5" />
                          <span>{t.wiki.touristPlacesTitle}</span>
                        </div>
                        <ul className="space-y-1 text-sm list-disc list-inside">
                          {parentPlacesList.map((place, idx) => (
                            <li key={idx}>{place}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => locateSite(selectedSite)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--ui-accent)',
                        color: 'var(--ui-accent-contrast)',
                      }}
                    >
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{t.heritage.showOnMap}</span>
                    </button>

                    {parent && onOpenCountry && (
                      <button
                        type="button"
                        onClick={() => onOpenCountry(parent.iso2)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border text-sm font-semibold whitespace-nowrap"
                        style={{
                          backgroundColor: 'var(--ui-surface)',
                          borderColor: 'var(--ui-border)',
                          color: 'var(--ui-text)',
                        }}
                      >
                        <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-accent)' }} />
                        <span>{t.tourism.openCountryWiki}</span>
                      </button>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {selectedCountry && !selectedSite && (
          <div className="p-4 sm:p-5 space-y-5">
            {(() => {
              const heritage = getCountryHeritage(selectedCountry);
              const sites = uiLang === 'ar' ? heritage.sitesAr : heritage.sitesEn;
              const tourism = getCountryTouristPlaces(selectedCountry);
              const touristPlaces = uiLang === 'ar' ? tourism.ar : tourism.en;
              return (
                <>
                  <HeritageMediaBanner
                    siteId={`history-${selectedCountry.iso2}`}
                    countryIso2={selectedCountry.iso2}
                    title={selectedCountry.names[searchLang] || selectedCountry.name}
                    subtitle={
                      tab === 'tourism'
                        ? touristPlaces[0]
                        : uiLang === 'ar'
                          ? heritage.sitesAr[0]
                          : heritage.sitesEn[0]
                    }
                    variant="hero"
                    uiLang={uiLang}
                  />

                  <div className="flex items-center gap-3.5">
                    <span className={`fi fi-${selectedCountry.iso2} text-4xl rounded-xs shrink-0`} />
                    <div className="min-w-0">
                      <h2 className="text-xl font-bold">
                        {selectedCountry.names[searchLang] || selectedCountry.name}
                      </h2>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                        {uiLang === 'ar'
                          ? CONTINENT_AR[selectedCountry.continent]
                          : selectedCountry.continent}{' '}
                        · {t.search.capital}: {selectedCountry.capitalLocalized[searchLang]}
                      </p>
                    </div>
                  </div>

                  <IntroVideoPlayer
                    title={selectedCountry.names[searchLang] || selectedCountry.name}
                    subtitle={uiLang === 'ar' ? tourism.ar[0] : tourism.en[0]}
                    siteId={`history-${selectedCountry.iso2}`}
                    countryIso2={selectedCountry.iso2}
                    uiLang={uiLang}
                    chapters={[
                      {
                        title: uiLang === 'ar' ? 'أبرز الأماكن السياحية' : 'Top Tourist Destinations',
                        caption: touristPlaces.join(uiLang === 'ar' ? '، ' : ', '),
                        durationSec: 14,
                      },
                      {
                        title: uiLang === 'ar' ? 'المواقع الأثرية والتراث' : 'Archaeological Heritage',
                        caption: sites.join(uiLang === 'ar' ? '، ' : ', '),
                        durationSec: 13,
                      },
                      {
                        title: uiLang === 'ar' ? 'التاريخ والمؤسسون والحكام' : 'Founders & Ancient Rulers',
                        caption: uiLang === 'ar'
                          ? `المؤسسون: ${heritage.foundedByAr}. أبرز من حكمها: ${heritage.ancientRulersAr}`
                          : `Founders: ${heritage.foundedByEn}. Ancient rulers: ${heritage.ancientRulersEn}`,
                        durationSec: 14,
                      },
                    ]}
                  />

                  {/* Tourist Attractions Section */}
                  <section
                    className="rounded-2xl border p-4 space-y-2.5"
                    style={{
                      backgroundColor: 'var(--ui-surface)',
                      borderColor: 'var(--ui-border)',
                    }}
                  >
                    <div
                      className="flex items-center gap-1.5 text-xs font-bold"
                      style={{ color: 'var(--ui-accent)' }}
                    >
                      <Camera className="w-4 h-4 shrink-0" />
                      <span>{t.wiki.touristPlacesTitle}</span>
                    </div>
                    <div className="space-y-2">
                      {touristPlaces.map((place, idx) => (
                        <div
                          key={`${selectedCountry.iso2}-tour-${idx}`}
                          className="rounded-xl border px-3 py-2 flex items-start gap-2.5 text-sm"
                          style={{
                            backgroundColor: 'var(--ui-surface-2)',
                            borderColor: 'var(--ui-border)',
                          }}
                        >
                          <span
                            className="w-5 h-5 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                            style={{
                              backgroundColor: 'var(--ui-surface)',
                              color: 'var(--ui-accent)',
                            }}
                          >
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed flex-1">{place}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Archaeological Sites & History Section */}
                  <div
                    className="space-y-4 border-y py-4"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold mb-1.5" style={{ color: 'var(--ui-accent)' }}>
                        <Landmark className="w-3.5 h-3.5" />
                        <span>{t.heritage.archaeologicalSites}</span>
                      </div>
                      <ul className="space-y-1 text-sm list-disc list-inside">
                        {sites.map((siteName, idx) => (
                          <li key={idx}>{siteName}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold mb-1" style={{ color: 'var(--ui-accent)' }}>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t.heritage.foundedBy}</span>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {uiLang === 'ar' ? heritage.foundedByAr : heritage.foundedByEn}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold mb-1" style={{ color: 'var(--ui-accent)' }}>
                        <Crown className="w-3.5 h-3.5" />
                        <span>{t.heritage.ancientRulers}</span>
                      </div>
                      <p className="text-sm leading-relaxed">
                        {uiLang === 'ar' ? heritage.ancientRulersAr : heritage.ancientRulersEn}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => locateCountry(selectedCountry)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--ui-accent)',
                        color: 'var(--ui-accent-contrast)',
                      }}
                    >
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{t.heritage.showOnMap}</span>
                    </button>

                    {onOpenCountry && (
                      <button
                        type="button"
                        onClick={() => onOpenCountry(selectedCountry.iso2)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl border text-sm font-semibold whitespace-nowrap"
                        style={{
                          backgroundColor: 'var(--ui-surface)',
                          borderColor: 'var(--ui-border)',
                          color: 'var(--ui-text)',
                        }}
                      >
                        <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-accent)' }} />
                        <span>{t.tourism.openCountryWiki}</span>
                      </button>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {!selectedSite && !selectedCountry && tab === 'sites' && (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filteredSites.map((site) => {
              const parent = countryByIso2.get(site.countryIso2);
              return (
                <div
                  key={site.id}
                  className="min-h-[68px] px-4 py-3 flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSite(site)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-start"
                  >
                    <HeritageMediaBanner
                      siteId={site.id}
                      countryIso2={site.countryIso2}
                      title={uiLang === 'ar' ? site.nameAr : site.nameEn}
                      variant="thumb"
                      uiLang={uiLang}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        {parent && (
                          <span className={`fi fi-${parent.iso2} text-sm rounded-xs shrink-0`} />
                        )}
                        <div className="text-sm font-semibold truncate">
                          {uiLang === 'ar' ? site.nameAr : site.nameEn}
                        </div>
                      </div>
                      <div className="text-xs truncate mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                        {parent ? parent.names[searchLang] || parent.name : ''} ·{' '}
                        {uiLang === 'ar' ? site.eraAr : site.eraEn}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => locateSite(site)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-accent)',
                    }}
                    title={t.heritage.showOnMap}
                    aria-label={t.heritage.showOnMap}
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
            {filteredSites.length === 0 && (
              <div className="p-8 text-center text-sm" style={{ color: 'var(--ui-muted)' }}>
                {t.search.noResults}
              </div>
            )}
          </div>
        )}

        {!selectedSite && !selectedCountry && (tab === 'tourism' || tab === 'countries') && (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filteredCountries.map((c) => {
              const heritage = getCountryHeritage(c);
              const tourism = getCountryTouristPlaces(c);
              const touristPlaces = uiLang === 'ar' ? tourism.ar : tourism.en;
              const firstSite = uiLang === 'ar' ? heritage.sitesAr[0] : heritage.sitesEn[0];
              return (
                <div
                  key={c.iso2}
                  className="min-h-[68px] px-4 py-3 flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCountry(c)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-start"
                  >
                    <HeritageMediaBanner
                      siteId={`history-${c.iso2}`}
                      countryIso2={c.iso2}
                      title={c.names[searchLang] || c.name}
                      variant="thumb"
                      uiLang={uiLang}
                    />
                    <span className={`fi fi-${c.iso2} text-xl rounded-xs shrink-0`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">
                        {c.names[searchLang] || c.name}
                      </div>
                      <div className="text-xs truncate mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                        {tab === 'tourism'
                          ? touristPlaces.slice(0, 2).join(' · ')
                          : `${firstSite} · ${
                              uiLang === 'ar' ? heritage.foundedByAr : heritage.foundedByEn
                            }`}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => locateCountry(c)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-accent)',
                    }}
                    title={t.heritage.showOnMap}
                    aria-label={t.heritage.showOnMap}
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
            {filteredCountries.length === 0 && (
              <div className="p-8 text-center text-sm" style={{ color: 'var(--ui-muted)' }}>
                {t.search.noResults}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
