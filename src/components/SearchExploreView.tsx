import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Camera,
  ChevronLeft,
  ChevronRight,
  Crown,
  Globe2,
  Landmark,
  Map as MapIcon,
  MapPin,
  MoreVertical,
  Search,
  Shuffle,
  Sparkles,
  Users,
  Waves,
  X,
} from 'lucide-react';
import { HeritageMediaBanner } from './HeritageMediaBanner';
import { IntroVideoPlayer } from './IntroVideoPlayer';
import {
  AtlasPreferences,
  CityRecord,
  Continent,
  CountryRecord,
  MapTarget,
  SearchCategory,
  StateRecord,
} from '../types/atlas';
import {
  CITIES_DATA,
  COUNTRIES_DATA,
  STATES_DATA,
  formatArea,
  formatPopulation,
} from '../data/atlasData';
import { getCountryHeritage } from '../data/heritageData';
import {
  getCountryArchaeologicalSites,
  getCountryBorders,
  getCountryCitiesAndStates,
  getCountryTranscontinental,
  getCountryWikiArticle,
  getRelatedNaturalFeatures,
} from '../data/wikiData';
import { CONTINENT_AR, UI_STRINGS } from '../data/i18n';

interface SearchExploreViewProps {
  preferences: AtlasPreferences;
  initialCategory?: SearchCategory;
  initialCountryIso2?: string | null;
  onBack: () => void;
  onOpenMap: (target?: MapTarget) => void;
}

type SortMode = 'name' | 'population' | 'area';
type ListFilterMode = 'all' | 'transcontinental' | 'bookmarks';

const BOOKMARKS_KEY = 'tb_atlas_wiki_bookmarks_v1';

const CONTINENTS: ('All' | Continent)[] = [
  'All',
  'Asia',
  'Europe',
  'Africa',
  'North America',
  'South America',
  'Oceania',
];

export const SearchExploreView: React.FC<SearchExploreViewProps> = ({
  preferences,
  initialCategory = 'menu',
  initialCountryIso2 = null,
  onBack,
  onOpenMap,
}) => {
  const [category, setCategory] = useState<SearchCategory>(initialCategory);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState<'All' | Continent>('All');
  const [listFilter, setListFilter] = useState<ListFilterMode>('all');
  const [sortBy, setSortBy] = useState<SortMode>('name');
  const [moreOpen, setMoreOpen] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState<CountryRecord | null>(() =>
    initialCountryIso2
      ? COUNTRIES_DATA.find((c) => c.iso2 === initialCountryIso2) || null
      : null
  );
  const [selectedState, setSelectedState] = useState<StateRecord | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityRecord | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const detailScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialCountryIso2) {
      const found = COUNTRIES_DATA.find((c) => c.iso2 === initialCountryIso2) || null;
      setSelectedCountry(found);
      setSelectedState(null);
      setSelectedCity(null);
    }
  }, [initialCountryIso2]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const lang = preferences.searchLanguage;
  const uiLang = preferences.uiLanguage;
  const encycLang = preferences.wikipediaLanguage === 'en' ? 'en' : uiLang;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  const countryByIso2 = useMemo(() => {
    const map = new Map<string, CountryRecord>();
    for (const c of COUNTRIES_DATA) map.set(c.iso2, c);
    return map;
  }, []);

  const countriesCount = useMemo(
    () => COUNTRIES_DATA.filter((c) => !c.isTerritory).length,
    []
  );
  const islandsCount = useMemo(
    () => COUNTRIES_DATA.filter((c) => c.isTerritory).length,
    []
  );
  const transcontinentalCount = useMemo(
    () =>
      COUNTRIES_DATA.filter(
        (c) => !c.isTerritory && Boolean(getCountryTranscontinental(c.iso2))
      ).length,
    []
  );

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COUNTRIES_DATA.filter((c) => {
      if (category === 'countries' && c.isTerritory) return false;
      if (category === 'islands' && !c.isTerritory) return false;
      if ((category === 'countries' || category === 'islands') && listFilter === 'bookmarks' && !bookmarks.includes(c.iso2)) {
        return false;
      }
      if (category === 'countries' && listFilter === 'transcontinental' && !getCountryTranscontinental(c.iso2)) {
        return false;
      }
      if (continent !== 'All' && c.continent !== continent) return false;
      if (!q) return true;

      const article = getCountryWikiArticle(c);
      const heritage = getCountryHeritage(c);
      const tr = article.transcontinental;
      return (
        c.name.toLowerCase().includes(q) ||
        c.names.ar.toLowerCase().includes(q) ||
        c.names[lang].toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.capitalLocalized.ar.toLowerCase().includes(q) ||
        (c.parentCountry?.ar.toLowerCase().includes(q) ?? false) ||
        (c.parentCountry?.en.toLowerCase().includes(q) ?? false) ||
        article.officialNameAr.toLowerCase().includes(q) ||
        article.officialNameEn.toLowerCase().includes(q) ||
        article.governmentAr.toLowerCase().includes(q) ||
        article.governmentEn.toLowerCase().includes(q) ||
        article.headOfStateAr.toLowerCase().includes(q) ||
        article.headOfStateEn.toLowerCase().includes(q) ||
        article.headOfGovAr.toLowerCase().includes(q) ||
        article.headOfGovEn.toLowerCase().includes(q) ||
        article.languagesAr.toLowerCase().includes(q) ||
        article.languagesEn.toLowerCase().includes(q) ||
        article.currencyAr.toLowerCase().includes(q) ||
        article.currencyEn.toLowerCase().includes(q) ||
        (tr?.continentsAr.toLowerCase().includes(q) ?? false) ||
        (tr?.continentsEn.toLowerCase().includes(q) ?? false) ||
        heritage.foundedByAr.toLowerCase().includes(q) ||
        heritage.ancientRulersAr.toLowerCase().includes(q) ||
        article.touristPlacesAr.some((p) => p.toLowerCase().includes(q)) ||
        article.touristPlacesEn.some((p) => p.toLowerCase().includes(q)) ||
        c.callingCode.includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'population') return b.population - a.population;
      if (sortBy === 'area') return b.areaKm2 - a.areaKm2;
      return (a.names[lang] || a.name).localeCompare(b.names[lang] || b.name, lang);
    });
  }, [query, continent, sortBy, lang, category, listFilter, bookmarks]);

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = STATES_DATA.filter((st) => {
      const parent = countryByIso2.get(st.countryIso2);
      if (continent !== 'All' && parent?.continent !== continent) return false;
      if (!q) return true;
      return (
        st.name.toLowerCase().includes(q) ||
        st.nameAr.toLowerCase().includes(q) ||
        st.localName.toLowerCase().includes(q) ||
        st.capital.toLowerCase().includes(q) ||
        st.capitalAr.toLowerCase().includes(q) ||
        (parent?.names[lang] || '').toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'population') return b.population - a.population;
      if (sortBy === 'area') return b.areaKm2 - a.areaKm2;
      const nameA = uiLang === 'ar' ? a.nameAr : a.name;
      const nameB = uiLang === 'ar' ? b.nameAr : b.name;
      return nameA.localeCompare(nameB, uiLang);
    });
  }, [query, continent, sortBy, lang, uiLang, countryByIso2]);

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CITIES_DATA.filter((ct) => {
      const parent = countryByIso2.get(ct.countryIso2);
      if (continent !== 'All' && parent?.continent !== continent) return false;
      if (!q) return true;
      return (
        ct.name.toLowerCase().includes(q) ||
        ct.names.ar.toLowerCase().includes(q) ||
        ct.names[lang].toLowerCase().includes(q) ||
        ct.stateName.toLowerCase().includes(q) ||
        (parent?.names[lang] || '').toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'population') return b.population - a.population;
      return (a.names[lang] || a.name).localeCompare(b.names[lang] || b.name, lang);
    });
  }, [query, continent, sortBy, lang, countryByIso2]);

  const toggleBookmark = (iso2: string) => {
    setBookmarks((prev) =>
      prev.includes(iso2) ? prev.filter((item) => item !== iso2) : [iso2, ...prev]
    );
  };

  const openCountryDetail = (c: CountryRecord) => {
    setSelectedCountry(c);
    setSelectedState(null);
    setSelectedCity(null);
    requestAnimationFrame(() => {
      detailScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const openRandomCountry = () => {
    const pool =
      filteredCountries.length > 0
        ? filteredCountries
        : COUNTRIES_DATA.filter((c) => (category === 'islands' ? c.isTerritory : !c.isTerritory));
    const randomCountry = pool[Math.floor(Math.random() * pool.length)];
    if (randomCountry) {
      openCountryDetail(randomCountry);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBackPress = () => {
    if (selectedCountry || selectedState || selectedCity) {
      setSelectedCountry(null);
      setSelectedState(null);
      setSelectedCity(null);
      return;
    }
    if (category !== 'menu') {
      setCategory('menu');
      setQuery('');
      setListFilter('all');
      return;
    }
    onBack();
  };

  const locateCountry = (c: CountryRecord) => {
    onOpenMap({
      type: 'country',
      label: c.name,
      lat: c.lat,
      lng: c.lng,
      zoom: c.areaKm2 > 2_000_000 ? 2.6 : c.areaKm2 > 150_000 ? 4.4 : c.areaKm2 > 5_000 ? 6.5 : 9,
      countryIso2: c.iso2,
      countryIsoNumeric: c.isoNumeric,
    });
  };

  const locateState = (st: StateRecord) => {
    onOpenMap({
      type: 'state',
      label: st.name,
      lat: st.lat,
      lng: st.lng,
      zoom: 6.5,
      countryIso2: st.countryIso2,
    });
  };

  const locateCity = (ct: CityRecord) => {
    onOpenMap({
      type: 'city',
      label: ct.name,
      lat: ct.lat,
      lng: ct.lng,
      zoom: 8.5,
      countryIso2: ct.countryIso2,
    });
  };

  const titleLabel =
    selectedCountry?.names[lang] ||
    (selectedState ? (uiLang === 'ar' ? selectedState.nameAr : selectedState.name) : null) ||
    selectedCity?.names[lang] ||
    (category === 'countries'
      ? t.search.countries
      : category === 'islands'
        ? t.search.islands
        : category === 'states'
          ? t.search.states
          : category === 'cities'
            ? t.search.cities
            : t.search.title);

  const searchPlaceholder =
    category === 'countries'
      ? t.search.placeholderCountries
      : category === 'islands'
        ? t.search.placeholderIslands
        : category === 'states'
          ? t.search.placeholderStates
          : category === 'cities'
            ? t.search.placeholderCities
            : t.search.placeholderMenu;

  const countryHeritage = selectedCountry ? getCountryHeritage(selectedCountry) : null;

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
            onClick={handleBackPress}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            aria-label="Back"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold tracking-tight truncate px-1">
            {titleLabel}
          </h1>
        </div>

        <div className="flex items-center shrink-0 relative">
          {(selectedCountry || category === 'countries' || category === 'islands') && (
            <button
              type="button"
              onClick={openRandomCountry}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
              title={t.wiki.randomArticle}
              aria-label={t.wiki.randomArticle}
            >
              <Shuffle className="w-4 h-4" />
            </button>
          )}
          {selectedCountry && (
            <button
              type="button"
              onClick={() => toggleBookmark(selectedCountry.iso2)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
              style={{
                color: bookmarks.includes(selectedCountry.iso2)
                  ? 'var(--ui-accent)'
                  : 'var(--ui-text)',
              }}
              title={
                bookmarks.includes(selectedCountry.iso2)
                  ? t.wiki.savedBookmark
                  : t.wiki.saveBookmark
              }
              aria-label={t.wiki.saveBookmark}
            >
              <Bookmark
                className={`w-4 h-4 ${
                  bookmarks.includes(selectedCountry.iso2) ? 'fill-current' : ''
                }`}
              />
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenMap()}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            title={t.menu.map}
            aria-label={t.menu.map}
          >
            <MapIcon className="w-5 h-5" />
          </button>
          {!selectedCountry && !selectedState && !selectedCity && (
            <>
              <button
                type="button"
                onClick={() => setSearchOpen((s) => !s)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors"
                style={{ color: searchOpen ? 'var(--ui-accent)' : 'var(--ui-text)' }}
                title={t.menu.search}
                aria-label={t.menu.search}
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setMoreOpen((m) => !m)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
                title={t.search.sortBy}
                aria-label={t.search.sortBy}
              >
                <MoreVertical className="w-5 h-5" />
              </button>
            </>
          )}

          {moreOpen && (
            <div
              className={`absolute top-12 w-48 border rounded-xl shadow-xl py-1 z-30 ${
                isRtl ? 'left-2' : 'right-2'
              }`}
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div className="px-3 py-1.5 text-xs" style={{ color: 'var(--ui-muted)' }}>
                {t.search.sortBy}
              </div>
              {(
                [
                  { id: 'name', label: t.search.sortName },
                  { id: 'population', label: t.search.sortPopulation },
                  { id: 'area', label: t.search.sortArea },
                ] as { id: SortMode; label: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setSortBy(mode.id);
                    setMoreOpen(false);
                  }}
                  className="w-full text-start px-3 py-2 text-sm transition-colors"
                  style={{
                    color: sortBy === mode.id ? 'var(--ui-accent)' : 'var(--ui-text)',
                    backgroundColor: sortBy === mode.id ? 'var(--ui-surface-2)' : 'transparent',
                  }}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {(searchOpen || category !== 'menu') &&
        !selectedCountry &&
        !selectedState &&
        !selectedCity && (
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
                placeholder={searchPlaceholder}
                className="w-full bg-transparent text-sm focus:outline-none"
                style={{ color: 'var(--ui-text)' }}
                autoFocus={searchOpen}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1"
                  style={{ color: 'var(--ui-muted)' }}
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {(category === 'countries' || category === 'islands') && (
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                <button
                  type="button"
                  onClick={() => setListFilter('all')}
                  className="px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: listFilter === 'all' ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                    borderColor: listFilter === 'all' ? 'var(--ui-accent)' : 'var(--ui-border)',
                    color: listFilter === 'all' ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                  }}
                >
                  {t.search.all} ({category === 'countries' ? countriesCount : islandsCount})
                </button>
                {category === 'countries' && (
                  <button
                    type="button"
                    onClick={() => setListFilter('transcontinental')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor:
                        listFilter === 'transcontinental'
                          ? 'var(--ui-accent)'
                          : 'var(--ui-surface-2)',
                      borderColor:
                        listFilter === 'transcontinental'
                          ? 'var(--ui-accent)'
                          : 'var(--ui-border)',
                      color:
                        listFilter === 'transcontinental'
                          ? 'var(--ui-accent-contrast)'
                          : 'var(--ui-text)',
                    }}
                  >
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>
                      {t.search.transcontinentalChip} ({transcontinentalCount})
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setListFilter('bookmarks')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: listFilter === 'bookmarks' ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                    borderColor: listFilter === 'bookmarks' ? 'var(--ui-accent)' : 'var(--ui-border)',
                    color: listFilter === 'bookmarks' ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                  }}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>
                    {t.wiki.bookmarksTab} ({bookmarks.length})
                  </span>
                </button>
              </div>
            )}

            {category !== 'menu' && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {CONTINENTS.map((cont) => {
                  const active = continent === cont;
                  return (
                    <button
                      key={cont}
                      type="button"
                      onClick={() => setContinent(cont)}
                      className="px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                        borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                        color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                      }}
                    >
                      {cont === 'All' ? t.search.all : uiLang === 'ar' ? CONTINENT_AR[cont] : cont}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

      <div ref={detailScrollRef} className="flex-1 overflow-y-auto">
        {selectedCountry && countryHeritage && (() => {
          const article = getCountryWikiArticle(selectedCountry);
          const displayAr = encycLang === 'ar';
          const { cities, states } = getCountryCitiesAndStates(
            selectedCountry.iso2,
            CITIES_DATA,
            STATES_DATA
          );
          const relatedFeatures = getRelatedNaturalFeatures(selectedCountry, 4);
          const borderCountries = getCountryBorders(selectedCountry.iso2, COUNTRIES_DATA);
          const countrySites = getCountryArchaeologicalSites(selectedCountry.iso2);

          const tocSections = [
            { id: 'country-sec-overview', label: t.wiki.sectionOverview },
            { id: 'country-sec-leadership', label: t.wiki.leadershipSection },
            { id: 'country-sec-geo', label: t.wiki.sectionGeography },
            { id: 'country-sec-history', label: t.wiki.sectionHistory },
            { id: 'country-sec-demo', label: t.wiki.sectionDemographics },
            { id: 'country-sec-econ', label: t.wiki.sectionEconomy },
            { id: 'country-sec-culture', label: t.wiki.sectionCulture },
            { id: 'country-sec-tourism', label: t.wiki.sectionTourism },
            { id: 'country-sec-related', label: t.wiki.sectionRelated },
          ];

          const infoboxRows = [
            {
              label: t.wiki.officialName,
              value: displayAr ? article.officialNameAr : article.officialNameEn,
            },
            {
              label: t.search.capital,
              value: selectedCountry.capitalLocalized[lang] || selectedCountry.capital,
            },
            ...(article.transcontinental
              ? [
                  {
                    label: t.wiki.continentsSpanned,
                    value: displayAr
                      ? article.transcontinental.continentsAr
                      : article.transcontinental.continentsEn,
                  },
                ]
              : []),
            {
              label: t.wiki.fifaRanking,
              value:
                article.fifaRank !== null
                  ? `#${article.fifaRank} (${article.fifaPoints} ${t.wiki.fifaPoints} · ${
                      displayAr ? article.fifaConfederationAr : article.fifaConfederationEn
                    })`
                  : t.wiki.fifaUnranked,
            },
            {
              label: t.wiki.landBorders,
              value:
                borderCountries.length > 0
                  ? `${borderCountries.length} (${borderCountries
                      .map((b) => b.names[lang] || b.name)
                      .join(uiLang === 'ar' ? '، ' : ', ')})`
                  : t.wiki.noLandBorders,
            },
            {
              label: t.wiki.headOfState,
              value: displayAr ? article.headOfStateAr : article.headOfStateEn,
            },
            {
              label: t.wiki.government,
              value: displayAr ? article.governmentAr : article.governmentEn,
            },
            {
              label: t.wiki.headOfGov,
              value: displayAr ? article.headOfGovAr : article.headOfGovEn,
            },
            {
              label: t.wiki.languages,
              value: displayAr ? article.languagesAr : article.languagesEn,
            },
            {
              label: t.wiki.currency,
              value: displayAr ? article.currencyAr : article.currencyEn,
            },
            {
              label: t.search.area,
              value: formatArea(selectedCountry.areaKm2, uiLang),
            },
            {
              label: t.search.population,
              value: formatPopulation(selectedCountry.population, uiLang),
            },
            {
              label: t.wiki.independence,
              value: displayAr ? article.independenceAr : article.independenceEn,
            },
            {
              label: t.wiki.climate,
              value: displayAr ? article.climateAr : article.climateEn,
            },
            {
              label: t.wiki.timezone,
              value: article.timezone,
              ltr: true,
            },
            {
              label: t.search.callingCode,
              value: selectedCountry.callingCode,
              ltr: true,
            },
            {
              label: t.wiki.tld,
              value: article.tld,
              ltr: true,
            },
            {
              label: t.wiki.drivingSide,
              value: article.drivingSide === 'right' ? t.wiki.drivingRight : t.wiki.drivingLeft,
            },
            {
              label: t.search.coordinates,
              value: `${selectedCountry.lat.toFixed(2)}°, ${selectedCountry.lng.toFixed(2)}°`,
              ltr: true,
            },
          ];

          return (
            <article className="p-4 sm:p-5 space-y-5">
              {/* Header & Actions */}
              <div className="space-y-3 border-b pb-4" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="flex items-center gap-4">
                  <span className={`fi fi-${selectedCountry.iso2} text-4xl rounded-sm shrink-0`} />
                  <div className="min-w-0">
                    <h2 className="text-2xl font-bold leading-tight">
                      {selectedCountry.names[lang] || selectedCountry.name}
                    </h2>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                      {displayAr ? article.officialNameAr : article.officialNameEn} ·{' '}
                      {uiLang === 'ar'
                        ? CONTINENT_AR[selectedCountry.continent]
                        : selectedCountry.continent}
                    </p>
                    {selectedCountry.isTerritory && selectedCountry.parentCountry && (
                      <p className="text-xs mt-0.5 font-medium" style={{ color: 'var(--ui-accent)' }}>
                        {t.search.dependentTerritory} · {t.search.belongsTo}{' '}
                        {selectedCountry.parentCountry[uiLang]}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => locateCountry(selectedCountry)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl whitespace-nowrap transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--ui-accent)',
                      color: 'var(--ui-accent-contrast)',
                    }}
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{t.search.showOnMap}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(selectedCountry.iso2)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border text-sm font-medium rounded-xl whitespace-nowrap transition-colors"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: bookmarks.includes(selectedCountry.iso2)
                        ? 'var(--ui-accent)'
                        : 'var(--ui-border)',
                      color: bookmarks.includes(selectedCountry.iso2)
                        ? 'var(--ui-accent)'
                        : 'var(--ui-text)',
                    }}
                  >
                    <Bookmark
                      className={`w-4 h-4 shrink-0 ${
                        bookmarks.includes(selectedCountry.iso2) ? 'fill-current' : ''
                      }`}
                    />
                    <span>
                      {bookmarks.includes(selectedCountry.iso2)
                        ? t.wiki.savedBookmark
                        : t.wiki.saveBookmark}
                    </span>
                  </button>
                </div>
              </div>

              {/* 1. Overview & Documentary Intro Video */}
              <section id="country-sec-overview" className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--ui-accent)' }}>
                    {t.wiki.sectionOverview}
                  </h3>
                  <p className="text-sm leading-relaxed">
                    {displayAr ? article.leadAr : article.leadEn}
                  </p>
                </div>

                <IntroVideoPlayer
                  title={selectedCountry.names[lang] || selectedCountry.name}
                  subtitle={`${displayAr ? article.officialNameAr : article.officialNameEn} · ${
                    selectedCountry.capitalLocalized[lang] || selectedCountry.capital
                  }`}
                  siteId={countrySites[0]?.id || `country-${selectedCountry.iso2}`}
                  countryIso2={selectedCountry.iso2}
                  chapters={[
                    {
                      title: t.wiki.sectionOverview,
                      caption: displayAr ? article.leadAr : article.leadEn,
                      durationSec: 9,
                    },
                    {
                      title: t.wiki.leadershipSection,
                      caption: `${t.wiki.headOfState}: ${
                        displayAr ? article.headOfStateAr : article.headOfStateEn
                      } (${displayAr ? article.governmentAr : article.governmentEn}) · ${
                        t.wiki.headOfGov
                      }: ${displayAr ? article.headOfGovAr : article.headOfGovEn}`,
                      durationSec: 10,
                    },
                    {
                      title: t.wiki.sectionHistory,
                      caption: displayAr ? article.historyAr : article.historyEn,
                      durationSec: 10,
                    },
                    {
                      title: t.wiki.touristPlacesTitle,
                      caption: (displayAr ? article.touristPlacesAr : article.touristPlacesEn).join(
                        displayAr ? '، ' : ', '
                      ),
                      durationSec: 9,
                    },
                    {
                      title: t.wiki.sectionEconomy,
                      caption: displayAr ? article.economySectionAr : article.economySectionEn,
                      durationSec: 9,
                    },
                  ]}
                  uiLang={uiLang}
                />
              </section>

              {/* Encyclopedia Infobox Card */}
              <section
                className="rounded-2xl border overflow-hidden"
                style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
              >
                <div
                  className="px-4 py-2.5 border-b flex items-center justify-between text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--ui-surface-2)',
                    borderColor: 'var(--ui-border)',
                    color: 'var(--ui-accent)',
                  }}
                >
                  <span>{t.wiki.infoboxTitle}</span>
                  <span className="font-mono" dir="ltr">
                    ISO: {selectedCountry.iso2.toUpperCase()} / {selectedCountry.isoNumeric}
                  </span>
                </div>
                <div className="divide-y text-xs" style={{ borderColor: 'var(--ui-border)' }}>
                  {infoboxRows.map((row) => (
                    <div
                      key={row.label}
                      className="px-4 py-2.5 grid grid-cols-[120px_1fr] gap-2 items-start"
                      style={{ borderColor: 'var(--ui-border)' }}
                    >
                      <span className="font-medium" style={{ color: 'var(--ui-muted)' }}>
                        {row.label}
                      </span>
                      <span
                        className={row.ltr ? 'font-mono font-medium' : 'font-medium'}
                        dir={row.ltr ? 'ltr' : undefined}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Leadership, Government & Cabinet Ministers */}
              <section
                id="country-sec-leadership"
                className="rounded-2xl border overflow-hidden"
                style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
              >
                <div
                  className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--ui-surface-2)',
                    borderColor: 'var(--ui-border)',
                    color: 'var(--ui-accent)',
                  }}
                >
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4 shrink-0" />
                    <span>{t.wiki.leadershipSection}</span>
                  </span>
                  <span className="text-[10px] font-medium" style={{ color: 'var(--ui-muted)' }}>
                    {t.wiki.leadershipUpdatedLabel}
                  </span>
                </div>
                <div className="p-4 space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.headOfState}</div>
                      <div className="font-bold mt-0.5 text-sm">
                        {displayAr ? article.headOfStateAr : article.headOfStateEn}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--ui-muted)' }}>
                        {displayAr ? article.headTitleAr : article.headTitleEn}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--ui-muted)' }}>{t.wiki.government}</div>
                      <div className="font-semibold mt-0.5">
                        {displayAr ? article.governmentAr : article.governmentEn}
                      </div>
                      <div className="mt-1" style={{ color: 'var(--ui-muted)' }}>
                        {t.wiki.headOfGov}:{' '}
                        <span className="font-medium" style={{ color: 'var(--ui-text)' }}>
                          {displayAr ? article.headOfGovAr : article.headOfGovEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {article.ministers.length > 0 && (
                    <div className="pt-2.5 border-t space-y-2" style={{ borderColor: 'var(--ui-border)' }}>
                      <div className="font-semibold" style={{ color: 'var(--ui-accent)' }}>
                        {t.wiki.cabinetMinisters}
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {article.ministers.map((min, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border"
                            style={{
                              backgroundColor: 'var(--ui-surface-2)',
                              borderColor: 'var(--ui-border)',
                            }}
                          >
                            <span style={{ color: 'var(--ui-muted)' }}>
                              {displayAr ? min.roleAr : min.roleEn}
                            </span>
                            <span className="font-semibold text-end">
                              {displayAr ? min.nameAr : min.nameEn}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* Table of Contents */}
              <nav
                aria-label={t.wiki.tableOfContents}
                className="rounded-2xl border p-3.5 space-y-2"
                style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
              >
                <div className="text-xs font-bold" style={{ color: 'var(--ui-muted)' }}>
                  {t.wiki.tableOfContents}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {tocSections.map((sec) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className="text-start text-xs py-1 px-1.5 rounded-lg hover:underline"
                      style={{ color: 'var(--ui-accent)' }}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>
              </nav>

              {/* 2. Geography & Climate */}
              <section id="country-sec-geo" className="space-y-2 pt-1">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionGeography}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text)' }}>
                  {displayAr ? article.geographyAr : article.geographyEn}
                </p>
                {article.transcontinental && (
                  <div
                    className="rounded-xl border p-3 text-xs space-y-1"
                    style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
                  >
                    <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ui-accent)' }}>
                      <Globe2 className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {t.wiki.transcontinentalSection}:{' '}
                        {displayAr
                          ? article.transcontinental.continentsAr
                          : article.transcontinental.continentsEn}
                      </span>
                    </div>
                    <p className="leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
                      {displayAr ? article.transcontinental.noteAr : article.transcontinental.noteEn}
                    </p>
                  </div>
                )}
              </section>

              {/* 3. History, Founders & Ancient Rulers */}
              <section id="country-sec-history" className="space-y-2.5 pt-1">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionHistory}
                </h3>
                <HeritageMediaBanner
                  siteId={`history-${selectedCountry.iso2}`}
                  countryIso2={selectedCountry.iso2}
                  title={
                    displayAr
                      ? `تاريخ ${selectedCountry.names.ar}`
                      : `History of ${selectedCountry.name}`
                  }
                  subtitle={displayAr ? countryHeritage.foundedByAr : countryHeritage.foundedByEn}
                  variant="hero"
                  uiLang={uiLang}
                />
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text)' }}>
                  {displayAr ? article.historyAr : article.historyEn}
                </p>

                <div
                  className="rounded-xl border p-3.5 space-y-2 text-xs"
                  style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
                >
                  <div>
                    <div
                      className="flex items-center gap-1.5 font-semibold"
                      style={{ color: 'var(--ui-accent)' }}
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.heritage.foundedBy}</span>
                    </div>
                    <div className="mt-0.5">
                      {displayAr ? countryHeritage.foundedByAr : countryHeritage.foundedByEn}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                      <Crown className="w-3.5 h-3.5 shrink-0" />
                      <span>{t.heritage.ancientRulers}</span>
                    </div>
                    <div className="mt-0.5">
                      {displayAr
                        ? countryHeritage.ancientRulersAr
                        : countryHeritage.ancientRulersEn}
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Demographics & Languages */}
              <section id="country-sec-demo" className="space-y-2 pt-1">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionDemographics}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text)' }}>
                  {displayAr ? article.demographicsAr : article.demographicsEn}
                </p>
              </section>

              {/* 5. Economy & Infrastructure */}
              <section id="country-sec-econ" className="space-y-2 pt-1">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionEconomy}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text)' }}>
                  {displayAr ? article.economySectionAr : article.economySectionEn}
                </p>
              </section>

              {/* 6. Culture & Archaeological Sites */}
              <section id="country-sec-culture" className="space-y-2.5 pt-1">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionCulture}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text)' }}>
                  {displayAr ? article.cultureAr : article.cultureEn}
                </p>

                {countrySites.length > 0 && (
                  <div className="space-y-2.5">
                    <HeritageMediaBanner
                      siteId={countrySites[0].id}
                      countryIso2={selectedCountry.iso2}
                      title={uiLang === 'ar' ? countrySites[0].nameAr : countrySites[0].nameEn}
                      subtitle={uiLang === 'ar' ? countrySites[0].eraAr : countrySites[0].eraEn}
                      variant="hero"
                      uiLang={uiLang}
                    />
                    {countrySites.length > 1 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {countrySites.slice(1).map((site) => (
                          <HeritageMediaBanner
                            key={site.id}
                            siteId={site.id}
                            countryIso2={site.countryIso2}
                            title={uiLang === 'ar' ? site.nameAr : site.nameEn}
                            subtitle={uiLang === 'ar' ? site.eraAr : site.eraEn}
                            variant="hero"
                            uiLang={uiLang}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div
                  className="rounded-xl border p-3.5 space-y-2 text-xs"
                  style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
                >
                  <div className="flex items-center gap-1.5 font-semibold text-amber-400">
                    <Landmark className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.heritage.archaeologicalSites}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1">
                    {(displayAr ? countryHeritage.sitesAr : countryHeritage.sitesEn).map(
                      (siteName) => (
                        <li key={siteName}>{siteName}</li>
                      )
                    )}
                  </ul>
                  {countrySites.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {countrySites.map((site) => (
                        <button
                          key={site.id}
                          type="button"
                          onClick={() =>
                            onOpenMap({
                              type: 'heritage',
                              label: uiLang === 'ar' ? site.nameAr : site.nameEn,
                              lat: site.lat,
                              lng: site.lng,
                              zoom: 7,
                              countryIso2: site.countryIso2,
                              siteId: site.id,
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-opacity hover:opacity-80"
                          style={{
                            backgroundColor: 'var(--ui-surface-2)',
                            borderColor: 'var(--ui-border)',
                            color: 'var(--ui-accent)',
                          }}
                        >
                          <MapPin className="w-3 h-3 inline me-1" />
                          {uiLang === 'ar' ? site.nameAr : site.nameEn}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* 7. Tourist Places & Landmarks */}
              <section id="country-sec-tourism" className="space-y-2.5 pt-1">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionTourism}
                </h3>
                <div
                  className="rounded-xl border p-3.5 space-y-2 text-xs"
                  style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
                >
                  <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ui-accent)' }}>
                    <Camera className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.wiki.touristPlacesTitle}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {(displayAr ? article.touristPlacesAr : article.touristPlacesEn).map(
                      (place, idx) => (
                        <li
                          key={place}
                          className="flex items-start gap-2 leading-relaxed"
                        >
                          <span
                            className="font-mono tabular-nums text-[11px] mt-0.5 shrink-0"
                            style={{ color: 'var(--ui-accent)' }}
                          >
                            {idx + 1}.
                          </span>
                          <span>{place}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </section>

              {/* 8. Land Borders & Related Links */}
              <section id="country-sec-related" className="space-y-3 pt-1 pb-6">
                <h3
                  className="text-base font-bold pb-1.5 border-b"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  {t.wiki.sectionRelated}
                </h3>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold" style={{ color: 'var(--ui-muted)' }}>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5" style={{ color: 'var(--ui-accent)' }} />
                      <span>{t.wiki.landBorders}</span>
                    </span>
                    <span className="font-mono">{borderCountries.length}</span>
                  </div>
                  {borderCountries.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {borderCountries.map((rc) => (
                          <button
                            key={rc.iso2}
                            type="button"
                            onClick={() => openCountryDetail(rc)}
                            className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-start transition-opacity hover:opacity-80"
                            style={{
                              backgroundColor: 'var(--ui-surface)',
                              borderColor: 'var(--ui-border)',
                            }}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className={`fi fi-${rc.iso2} rounded-xs shrink-0`} />
                              <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">
                                  {rc.names[lang] || rc.name}
                                </div>
                                <div className="text-[11px] truncate" style={{ color: 'var(--ui-muted)' }}>
                                  {rc.capitalLocalized[lang] || rc.capital}
                                </div>
                              </div>
                            </div>
                          </button>
                      ))}
                    </div>
                  ) : (
                    <div
                      className="px-3.5 py-2.5 rounded-xl border text-xs"
                      style={{
                        backgroundColor: 'var(--ui-surface)',
                        borderColor: 'var(--ui-border)',
                        color: 'var(--ui-muted)',
                      }}
                    >
                      {t.wiki.noLandBorders}
                    </div>
                  )}
                </div>

                {(cities.length > 0 || states.length > 0) && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold" style={{ color: 'var(--ui-muted)' }}>
                      {t.wiki.majorCitiesStates}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cities.map((city) => (
                        <button
                          key={city.id}
                          type="button"
                          onClick={() =>
                            onOpenMap({
                              type: 'city',
                              label: city.name,
                              lat: city.lat,
                              lng: city.lng,
                              zoom: 8.5,
                              countryIso2: city.countryIso2,
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg border text-xs transition-opacity hover:opacity-80"
                          style={{
                            backgroundColor: 'var(--ui-surface)',
                            borderColor: 'var(--ui-border)',
                          }}
                        >
                          {city.names[lang] || city.name}
                        </button>
                      ))}
                      {states.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() =>
                            onOpenMap({
                              type: 'state',
                              label: st.name,
                              lat: st.lat,
                              lng: st.lng,
                              zoom: 6.5,
                              countryIso2: st.countryIso2,
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg border text-xs transition-opacity hover:opacity-80"
                          style={{
                            backgroundColor: 'var(--ui-surface)',
                            borderColor: 'var(--ui-border)',
                          }}
                        >
                          {uiLang === 'ar' ? st.nameAr : st.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="text-xs font-semibold" style={{ color: 'var(--ui-muted)' }}>
                    {t.wiki.nearbyNature}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {relatedFeatures.map((feat) => (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() =>
                          onOpenMap({
                            type: 'feature',
                            label: uiLang === 'ar' ? feat.nameAr : feat.nameEn,
                            lat: feat.lat,
                            lng: feat.lng,
                            zoom: feat.category === 'ocean' ? 2.6 : 5.8,
                            featureId: feat.id,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-opacity hover:opacity-80"
                        style={{
                          backgroundColor: 'var(--ui-surface)',
                          borderColor: 'var(--ui-border)',
                        }}
                      >
                        <Waves className="w-3.5 h-3.5" style={{ color: 'var(--ui-accent)' }} />
                        <span>{uiLang === 'ar' ? feat.nameAr : feat.nameEn}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </article>
          );
        })()}

        {selectedState && !selectedCountry && (
          <div className="p-4 sm:p-5 space-y-5">
            <div>
              <h2 className="text-xl font-bold">
                {uiLang === 'ar' ? selectedState.nameAr : selectedState.name}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {selectedState.localName} ·{' '}
                {uiLang === 'ar' ? selectedState.typeAr : selectedState.type}
              </p>
            </div>
            <div
              className="grid grid-cols-2 gap-3 border-y py-4 text-sm"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.capital}
                </div>
                <div className="font-medium mt-0.5">
                  {uiLang === 'ar' ? selectedState.capitalAr : selectedState.capital}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.population}
                </div>
                <div className="font-mono tabular-nums font-medium mt-0.5">
                  {selectedState.population.toLocaleString('en-US')}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.area}
                </div>
                <div className="font-mono tabular-nums font-medium mt-0.5">
                  {formatArea(selectedState.areaKm2, uiLang)}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.coordinates}
                </div>
                <div className="font-mono tabular-nums font-medium mt-0.5" dir="ltr">
                  {selectedState.lat.toFixed(2)}°, {selectedState.lng.toFixed(2)}°
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => locateState(selectedState)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl whitespace-nowrap"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t.search.showOnMap}</span>
            </button>
          </div>
        )}

        {selectedCity && !selectedCountry && !selectedState && (
          <div className="p-4 sm:p-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className={`fi fi-${selectedCity.countryIso2} text-3xl rounded-sm shrink-0`} />
              <div>
                <h2 className="text-xl font-bold">
                  {selectedCity.names[lang] || selectedCity.name}
                </h2>
                <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                  {selectedCity.stateName} · {countryByIso2.get(selectedCity.countryIso2)?.names[lang]}
                </p>
              </div>
            </div>
            <div
              className="grid grid-cols-2 gap-3 border-y py-4 text-sm"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.population}
                </div>
                <div className="font-mono tabular-nums font-medium mt-0.5">
                  {selectedCity.population.toLocaleString('en-US')}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.elevation}
                </div>
                <div className="font-mono tabular-nums font-medium mt-0.5">
                  {selectedCity.elevationM} m
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.status}
                </div>
                <div className="font-medium mt-0.5">
                  {selectedCity.isCapital ? t.search.nationalCapital : t.search.majorCity}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.coordinates}
                </div>
                <div className="font-mono tabular-nums font-medium mt-0.5" dir="ltr">
                  {selectedCity.lat.toFixed(2)}°, {selectedCity.lng.toFixed(2)}°
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => locateCity(selectedCity)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl whitespace-nowrap"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t.search.showOnMap}</span>
            </button>
          </div>
        )}

        {category === 'menu' && !selectedCountry && !selectedState && !selectedCity && (
          <div>
            {query.trim() ? (
              <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
                {filteredCountries.slice(0, 12).map((c) => (
                  <button
                    key={`q-c-${c.iso2}`}
                    type="button"
                    onClick={() => openCountryDetail(c)}
                    className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between text-start transition-colors"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`fi fi-${c.iso2} text-lg rounded-xs shrink-0`} />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {c.names[lang] || c.name}
                        </div>
                        <div className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                          {c.isTerritory ? t.search.islandLabel : t.search.countryLabel} ·{' '}
                          {c.capitalLocalized[lang]}
                          {c.isTerritory && c.parentCountry
                            ? ` · ${t.search.belongsTo} ${c.parentCountry[uiLang]}`
                            : ''}
                        </div>
                      </div>
                    </div>
                    <ChevronIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
                  </button>
                ))}
                {filteredStates.slice(0, 5).map((st) => (
                  <button
                    key={`q-s-${st.id}`}
                    type="button"
                    onClick={() => setSelectedState(st)}
                    className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between text-start transition-colors"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {uiLang === 'ar' ? st.nameAr : st.name}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                        {uiLang === 'ar' ? st.typeAr : st.type} ·{' '}
                        {countryByIso2.get(st.countryIso2)?.names[lang]}
                      </div>
                    </div>
                    <ChevronIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
                  </button>
                ))}
                {filteredCities.slice(0, 6).map((ct) => (
                  <button
                    key={`q-ct-${ct.id}`}
                    type="button"
                    onClick={() => setSelectedCity(ct)}
                    className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between text-start transition-colors"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`fi fi-${ct.countryIso2} text-lg rounded-xs shrink-0`} />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {ct.names[lang] || ct.name}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                          {t.search.cityLabel} · {ct.stateName}
                        </div>
                      </div>
                    </div>
                    <ChevronIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
                  </button>
                ))}
                {filteredCountries.length === 0 &&
                  filteredStates.length === 0 &&
                  filteredCities.length === 0 && (
                    <div className="p-8 text-center text-sm" style={{ color: 'var(--ui-muted)' }}>
                      {t.search.noResults}
                    </div>
                  )}
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
                <button
                  type="button"
                  onClick={() => {
                    setListFilter('all');
                    setCategory('countries');
                  }}
                  className="w-full min-h-[62px] px-5 py-4 flex items-center justify-between text-start transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <span className="text-base font-medium">{t.search.countries}</span>
                  <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--ui-muted)' }}>
                    {countriesCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('countries');
                    setListFilter('transcontinental');
                  }}
                  className="w-full min-h-[62px] px-5 py-4 flex items-center justify-between text-start transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <span className="text-base font-medium">{t.search.transcontinentalChip}</span>
                  <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--ui-accent)' }}>
                    {transcontinentalCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('islands')}
                  className="w-full min-h-[62px] px-5 py-4 flex items-center justify-between text-start transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <span className="text-base font-medium">{t.search.islands}</span>
                  <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--ui-muted)' }}>
                    {islandsCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('states')}
                  className="w-full min-h-[62px] px-5 py-4 flex items-center justify-between text-start transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <span className="text-base font-medium">{t.search.states}</span>
                  <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--ui-muted)' }}>
                    {STATES_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('cities')}
                  className="w-full min-h-[62px] px-5 py-4 flex items-center justify-between text-start transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <span className="text-base font-medium">{t.search.cities}</span>
                  <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--ui-muted)' }}>
                    {CITIES_DATA.length}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {(category === 'countries' || category === 'islands') && !selectedCountry && (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filteredCountries.map((c) => {
              const article = getCountryWikiArticle(c);
              const isBookmarked = bookmarks.includes(c.iso2);
              return (
                <div
                  key={c.iso2}
                  className="min-h-[68px] px-4 py-3 flex items-center justify-between gap-2 transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => openCountryDetail(c)}
                    className="flex items-start gap-3.5 min-w-0 flex-1 text-start"
                  >
                    <span className={`fi fi-${c.iso2} text-xl rounded-xs shrink-0 mt-0.5`} />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-semibold truncate">
                          {c.names[lang] || c.name}
                        </span>
                        {article.transcontinental && (
                          <span
                            className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded shrink-0"
                            style={{
                              backgroundColor: 'var(--ui-surface-2)',
                              color: 'var(--ui-accent)',
                            }}
                          >
                            {uiLang === 'ar'
                              ? article.transcontinental.continentsAr
                              : article.transcontinental.continentsEn}
                          </span>
                        )}
                        {isBookmarked && (
                          <Bookmark
                            className="w-3.5 h-3.5 shrink-0 fill-current"
                            style={{ color: 'var(--ui-accent)' }}
                          />
                        )}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                        {uiLang === 'ar' ? article.officialNameAr : article.officialNameEn}
                      </div>
                      <div className="text-[11px] truncate" style={{ color: 'var(--ui-accent)' }}>
                        {c.capitalLocalized[lang]}
                        {c.isTerritory && c.parentCountry
                          ? ` · ${t.search.belongsTo} ${c.parentCountry[uiLang]}`
                          : ''}{' '}
                        · {article.borders.length > 0
                          ? `${article.borders.length} ${t.wiki.bordersCountUnit}`
                          : uiLang === 'ar'
                            ? 'جزيرة بحرية'
                            : 'Maritime'}{' '}
                        · {formatPopulation(c.population, uiLang)}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => locateCountry(c)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0 transition-colors"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-accent)',
                    }}
                    title={t.search.showOnMap}
                    aria-label={t.search.showOnMap}
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
            {filteredCountries.length === 0 && (
              <div className="p-8 text-center text-sm" style={{ color: 'var(--ui-muted)' }}>
                {listFilter === 'bookmarks' ? t.wiki.noBookmarks : t.search.noResults}
              </div>
            )}
          </div>
        )}

        {category === 'states' && !selectedState && (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filteredStates.map((st) => {
              const parent = countryByIso2.get(st.countryIso2);
              return (
                <div
                  key={st.id}
                  className="min-h-[62px] px-4 py-3 flex items-center justify-between gap-2"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedState(st)}
                    className="flex items-center gap-3.5 min-w-0 flex-1 text-start"
                  >
                    {parent && <span className={`fi fi-${parent.iso2} text-lg rounded-xs shrink-0`} />}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {uiLang === 'ar' ? st.nameAr : st.name}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                        {uiLang === 'ar' ? st.typeAr : st.type} · {parent?.names[lang]} ·{' '}
                        {t.search.capital}: {uiLang === 'ar' ? st.capitalAr : st.capital}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => locateState(st)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-accent)',
                    }}
                    title={t.search.showOnMap}
                    aria-label={t.search.showOnMap}
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
            {filteredStates.length === 0 && (
              <div className="p-8 text-center text-sm" style={{ color: 'var(--ui-muted)' }}>
                {t.search.noResults}
              </div>
            )}
          </div>
        )}

        {category === 'cities' && !selectedCity && (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filteredCities.map((ct) => {
              const parent = countryByIso2.get(ct.countryIso2);
              return (
                <div
                  key={ct.id}
                  className="min-h-[62px] px-4 py-3 flex items-center justify-between gap-2"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCity(ct)}
                    className="flex items-center gap-3.5 min-w-0 flex-1 text-start"
                  >
                    <span className={`fi fi-${ct.countryIso2} text-lg rounded-xs shrink-0`} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">
                        {ct.names[lang] || ct.name}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--ui-muted)' }}>
                        {ct.isCapital ? `${t.search.nationalCapital} · ` : ''}
                        {parent?.names[lang]} · {formatPopulation(ct.population, uiLang)}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => locateCity(ct)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-accent)',
                    }}
                    title={t.search.showOnMap}
                    aria-label={t.search.showOnMap}
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
            {filteredCities.length === 0 && (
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
