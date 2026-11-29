export type AppView =
  | 'home'
  | 'map'
  | 'search'
  | 'features'
  | 'heritage'
  | 'quiz'
  | 'compass'
  | 'preferences';

export type SearchCategory = 'menu' | 'countries' | 'islands' | 'states' | 'cities';

export type GeoFeatureCategory =
  | 'strait'
  | 'ocean'
  | 'passage'
  | 'sea'
  | 'river'
  | 'lake'
  | 'desert'
  | 'forest';

export type QuizMode =
  | 'country_to_flag'
  | 'flag_to_country'
  | 'country_to_capital'
  | 'area'
  | 'population'
  | 'calling_codes';

export type LanguageCode = 'ar' | 'en' | 'de' | 'fr' | 'es';

export type UiLanguage = 'ar' | 'en';

export type UiThemeId = 'ocean' | 'emerald' | 'amber' | 'royal' | 'daylight';

export type MapTheme = 'dark' | 'classic' | 'topo' | 'contrast' | 'custom';

export type MapFontSize = 'small' | 'medium' | 'large' | 'xlarge';

export type Continent =
  | 'Asia'
  | 'Europe'
  | 'Africa'
  | 'North America'
  | 'South America'
  | 'Oceania';

export interface LocalizedText {
  ar: string;
  en: string;
  de: string;
  fr: string;
  es: string;
}

export interface CountryHeritageProfile {
  sitesAr: string[];
  sitesEn: string[];
  foundedByAr: string;
  foundedByEn: string;
  ancientRulersAr: string;
  ancientRulersEn: string;
}

export interface CountryRecord {
  isoNumeric: string;
  iso2: string;
  name: string;
  names: LocalizedText;
  capital: string;
  capitalLocalized: LocalizedText;
  continent: Continent;
  areaKm2: number;
  population: number;
  callingCode: string;
  currency: string;
  lat: number;
  lng: number;
  isTerritory: boolean;
  parentCountry?: {
    ar: string;
    en: string;
  };
  summary: {
    ar: string;
    en: string;
  };
}

export interface StateRecord {
  id: string;
  countryIso2: string;
  name: string;
  nameAr: string;
  localName: string;
  type: string;
  typeAr: string;
  capital: string;
  capitalAr: string;
  population: number;
  areaKm2: number;
  lat: number;
  lng: number;
}

export interface CityRecord {
  id: string;
  countryIso2: string;
  stateName: string;
  name: string;
  names: LocalizedText;
  population: number;
  lat: number;
  lng: number;
  isCapital: boolean;
  elevationM: number;
}

export interface GeoFeatureRecord {
  id: string;
  category: GeoFeatureCategory;
  nameAr: string;
  nameEn: string;
  regionAr: string;
  regionEn: string;
  metricAr: string;
  metricEn: string;
  lat: number;
  lng: number;
  descriptionAr: string;
  descriptionEn: string;
}

export interface ArchaeologicalSiteRecord {
  id: string;
  countryIso2: string;
  nameAr: string;
  nameEn: string;
  foundedByAr: string;
  foundedByEn: string;
  ancientRulersAr: string;
  ancientRulersEn: string;
  eraAr: string;
  eraEn: string;
  lat: number;
  lng: number;
  descriptionAr: string;
  descriptionEn: string;
}

export interface CustomMapColors {
  ocean: string;
  land: string;
  border: string;
  selected: string;
}

export interface MapLayerVisibility {
  straits: boolean;
  oceans: boolean;
  passages: boolean;
  seas: boolean;
  rivers: boolean;
  lakes: boolean;
  deserts: boolean;
  forests: boolean;
  heritage: boolean;
  islands: boolean;
}

export interface AtlasPreferences {
  uiLanguage: UiLanguage;
  uiTheme: UiThemeId;
  customUiAccent: string;
  fullScreenMode: boolean;
  mapLanguage: LanguageCode;
  searchLanguage: LanguageCode;
  wikipediaLanguage: LanguageCode;
  mapScaleBar: boolean;
  mapTheme: MapTheme;
  customMapColors: CustomMapColors;
  fontSize: MapFontSize;
  gpsEnabled: boolean;
  mapLayers: MapLayerVisibility;
}

export interface MapTarget {
  type: 'country' | 'state' | 'city' | 'feature' | 'heritage' | 'gps';
  label: string;
  lat: number;
  lng: number;
  zoom: number;
  countryIso2?: string;
  countryIsoNumeric?: string;
  featureId?: string;
  siteId?: string;
}

export interface QuizStats {
  bestScores: Record<QuizMode, { bestPct: number; gamesPlayed: number; bestStreak: number }>;
}

export interface WikiArticleData {
  iso2: string;
  officialNameAr: string;
  officialNameEn: string;
  governmentAr: string;
  governmentEn: string;
  languagesAr: string;
  languagesEn: string;
  currencyAr: string;
  currencyEn: string;
  timezone: string;
  tld: string;
  drivingSide: 'right' | 'left';
  independenceAr: string;
  independenceEn: string;
  climateAr: string;
  climateEn: string;
  economyAr: string;
  economyEn: string;
  leadAr: string;
  leadEn: string;
  geographyAr: string;
  geographyEn: string;
  historyAr: string;
  historyEn: string;
  demographicsAr: string;
  demographicsEn: string;
  economySectionAr: string;
  economySectionEn: string;
  cultureAr: string;
  cultureEn: string;
  borders: string[];
  fifaRank: number | null;
  fifaPoints: number | null;
  fifaConfederationAr: string;
  fifaConfederationEn: string;
  transcontinental: {
    continentsAr: string;
    continentsEn: string;
    type: 'contiguous' | 'intercontinental';
    noteAr: string;
    noteEn: string;
  } | null;
}
