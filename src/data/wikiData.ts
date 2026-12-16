import {
  ArchaeologicalSiteRecord,
  CityRecord,
  CountryRecord,
  GeoFeatureRecord,
  StateRecord,
  WikiArticleData,
} from '../types/atlas';
import { WORLD_234_WIKI_FACTS, WikiFactTuple } from './world234WikiFacts';
import { getCountryHeritage, ARCHAEOLOGICAL_SITES } from './heritageData';
import { GEO_FEATURES_DATA } from './geoFeatures';
import { CONTINENT_AR } from './i18n';
import {
  COUNTRY_LAND_BORDERS,
  FIFA_WORLD_RANKINGS,
  FifaRankingEntry,
  TRANSCONTINENTAL_COUNTRIES,
  TranscontinentalInfo,
} from './countryBordersAndFifa';
import { getCountryGovernance } from './countryGovernance';
import { getCountryTouristPlaces } from './countryTourism';

const FALLBACK_FIFA: FifaRankingEntry = {
  rank: null,
  points: null,
  confederationAr: 'غير منضم للفيفا',
  confederationEn: 'Non-FIFA Member',
};

const FALLBACK_FACT: WikiFactTuple = [
  'إقليم جغرافي',
  'Geographic Territory',
  'إدارة محلية',
  'Local Administration',
  'العربية / الإنجليزية',
  'Local Languages',
  'العملة الوطنية',
  'Local Currency',
  'UTC+0',
  '.org',
  'right',
  'تاريخ حديث',
  'Modern Era',
  'مناخ معتدل',
  'Temperate climate',
  'الخدمات والزراعة والتجارة',
  'Services, agriculture & trade',
  'موقع جغرافي ضمن الشبكة العالمية.',
  'Geographic territory within the global atlas.',
];

export function getCountryWikiArticle(country: CountryRecord): WikiArticleData {
  const f = WORLD_234_WIKI_FACTS[country.iso2] || FALLBACK_FACT;
  const [
    officialNameAr,
    officialNameEn,
    governmentAr,
    governmentEn,
    languagesAr,
    languagesEn,
    currencyAr,
    currencyEn,
    timezone,
    tld,
    drivingSide,
    independenceAr,
    independenceEn,
    climateAr,
    climateEn,
    economyAr,
    economyEn,
    geoNoteAr,
    geoNoteEn,
  ] = f;

  const heritage = getCountryHeritage(country);
  const governance = getCountryGovernance(country, governmentAr, governmentEn);
  const tourism = getCountryTouristPlaces(country);
  const contAr = CONTINENT_AR[country.continent];
  const popFormatted = country.population.toLocaleString('en-US');
  const areaFormatted = country.areaKm2.toLocaleString('en-US');

  const leadAr =
    country.isTerritory && country.parentCountry
      ? `${country.names.ar}، ورسمياً ${officialNameAr}، هي ${governmentAr} تتبع ${country.parentCountry.ar} وتقع في قارة ${contAr}. عاصمتها ومركزها الإداري ${country.capitalLocalized.ar}، وتبلغ مساحتها نحو ${areaFormatted} كم² ويقطنها قرابة ${popFormatted} نسمة. ${geoNoteAr}`
      : `${country.names.ar}، ورسمياً ${officialNameAr}، هي دولة تقع في قارة ${contAr} بنظام حكم ${governmentAr}. عاصمتها ${country.capitalLocalized.ar}، وتبلغ مساحتها الإجمالية ${areaFormatted} كم² بعدد سكان يقدّر بنحو ${popFormatted} نسمة. ${geoNoteAr}`;

  const leadEn =
    country.isTerritory && country.parentCountry
      ? `${country.name}, officially ${officialNameEn}, is a ${governmentEn} associated with ${country.parentCountry.en} in ${country.continent}. Its capital is ${country.capital}, spanning ${areaFormatted} km² with a population of approximately ${popFormatted}. ${geoNoteEn}`
      : `${country.name}, officially ${officialNameEn}, is a country in ${country.continent} governed as a ${governmentEn}. Its capital is ${country.capital}, covering ${areaFormatted} km² with an estimated population of ${popFormatted}. ${geoNoteEn}`;

  const geographyAr = `${geoNoteAr} تقع عند الإحداثيات الجغرافية ${country.lat.toFixed(2)}° خط عرض و${country.lng.toFixed(2)}° خط طول ضمن النطاق الزمني ${timezone}. يسودها ${climateAr}، مما يشكّل تنوعاً في الموارد المائية والغطاء النباتي والحياة الفطرية.`;

  const geographyEn = `${geoNoteEn} Positioned around ${country.lat.toFixed(2)}° latitude and ${country.lng.toFixed(2)}° longitude in time zone ${timezone}. It experiences a ${climateEn}, shaping its ecosystems, waterways, and settlement patterns.`;

  const historyAr = `أسّس تاريخ ${country.names.ar} وحضارتها الأولى: ${heritage.foundedByAr}. تعاقبت على حكم هذه الأرض في القدم دول وإمبراطوريات متعددة أبرزها: ${heritage.ancientRulersAr}. وفي التاريخ الحديث يُعدّ (${independenceAr}) محطة مفصلية في تشكل كيانها المعاصر.`;

  const historyEn = `The early historical foundations of ${country.name} trace back to ${heritage.foundedByEn}. Across antiquity and medieval eras, the land was governed or influenced by ${heritage.ancientRulersEn}. A defining modern constitutional milestone was ${independenceEn}.`;

  const demographicsAr = `يبلغ تعداد سكان ${country.names.ar} نحو ${popFormatted} نسمة يتوزعون حول العاصمة ${country.capitalLocalized.ar} والمدن والمناطق الحيوية. اللغات الرسمية أو السائدة هي: ${languagesAr}. وتُستخدم العملة الوطنية (${currencyAr}) في المعاملات اليومية.`;

  const demographicsEn = `${country.name} has a population of roughly ${popFormatted} centered around ${country.capital} and regional hubs. Primary languages spoken include ${languagesEn}, with ${currencyEn} serving as the official currency.`;

  const economySectionAr = `يرتكز اقتصاد ${country.names.ar} على قطاعات رئيسية تشمل: ${economyAr}. كما تعتمد البنية التحتية على شبكة المواصلات بنظام قيادة السيارات على جهة ${
    drivingSide === 'right' ? 'اليمين' : 'اليسار'
  }، ورمز الاتصال الدولي ${country.callingCode} ونطاق الإنترنت الوطني (${tld}).`;

  const economySectionEn = `The economy of ${country.name} is driven by ${economyEn}. Infrastructure and communications operate on ${drivingSide}-hand road traffic, international dialing prefix ${country.callingCode}, and internet country-code TLD ${tld}.`;

  const cultureAr = `تزخر ${country.names.ar} بإرث ثقافي وأثري عريق يظهر في مواقعها التاريخية البارزة: ${heritage.sitesAr.join('، ')}، إلى جانب تقاليدها في العمارة والفنون والمطبخ المحلي والحرف اليدوية.`;

  const cultureEn = `${country.name} preserves a distinctive cultural and archaeological legacy reflected in landmarks such as ${heritage.sitesEn.join(', ')}, alongside rich traditions in architecture, cuisine, music, and craftsmanship.`;

  const borders = COUNTRY_LAND_BORDERS[country.iso2] || [];
  const fifa = FIFA_WORLD_RANKINGS[country.iso2] || FALLBACK_FIFA;
  const transcontinental = TRANSCONTINENTAL_COUNTRIES[country.iso2] || null;

  return {
    iso2: country.iso2,
    officialNameAr,
    officialNameEn,
    governmentAr,
    governmentEn,
    headOfStateAr: governance.headOfStateAr,
    headOfStateEn: governance.headOfStateEn,
    headTitleAr: governance.headTitleAr,
    headTitleEn: governance.headTitleEn,
    headOfGovAr: governance.headOfGovAr,
    headOfGovEn: governance.headOfGovEn,
    ministers: governance.ministers,
    touristPlacesAr: tourism.ar,
    touristPlacesEn: tourism.en,
    languagesAr,
    languagesEn,
    currencyAr,
    currencyEn,
    timezone,
    tld,
    drivingSide,
    independenceAr,
    independenceEn,
    climateAr,
    climateEn,
    economyAr,
    economyEn,
    leadAr,
    leadEn,
    geographyAr,
    geographyEn,
    historyAr,
    historyEn,
    demographicsAr,
    demographicsEn,
    economySectionAr,
    economySectionEn,
    cultureAr,
    cultureEn,
    borders,
    fifaRank: fifa.rank,
    fifaPoints: fifa.points,
    fifaConfederationAr: fifa.confederationAr,
    fifaConfederationEn: fifa.confederationEn,
    transcontinental,
  };
}

export function getCurrencyDisplay(iso2: string, uiLang: 'ar' | 'en'): string {
  const f = WORLD_234_WIKI_FACTS[iso2];
  if (!f) return '—';
  return uiLang === 'ar' ? f[6] : f[7];
}

export function getRelatedNaturalFeatures(country: CountryRecord, limit = 4): GeoFeatureRecord[] {
  const distSq = (f: GeoFeatureRecord) =>
    Math.pow(f.lat - country.lat, 2) + Math.pow(f.lng - country.lng, 2);
  return [...GEO_FEATURES_DATA].sort((a, b) => distSq(a) - distSq(b)).slice(0, limit);
}

export function getCountryArchaeologicalSites(countryIso2: string): ArchaeologicalSiteRecord[] {
  return ARCHAEOLOGICAL_SITES.filter((s) => s.countryIso2 === countryIso2);
}

export function getCountryBorders(
  countryIso2: string,
  allCountries: CountryRecord[]
): CountryRecord[] {
  const borderCodes = COUNTRY_LAND_BORDERS[countryIso2] || [];
  const byIso = new Map(allCountries.map((c) => [c.iso2, c]));
  return borderCodes
    .map((code) => byIso.get(code))
    .filter((c): c is CountryRecord => Boolean(c));
}

export function getCountryFifaRanking(countryIso2: string): FifaRankingEntry {
  return FIFA_WORLD_RANKINGS[countryIso2] || FALLBACK_FIFA;
}

export function getCountryTranscontinental(countryIso2: string): TranscontinentalInfo | null {
  return TRANSCONTINENTAL_COUNTRIES[countryIso2] || null;
}

export function getRelatedCountries(
  country: CountryRecord,
  allCountries: CountryRecord[],
  limit?: number
): CountryRecord[] {
  const borders = getCountryBorders(country.iso2, allCountries);
  return typeof limit === 'number' ? borders.slice(0, limit) : borders;
}

export function getCountryCitiesAndStates(
  countryIso2: string,
  allCities: CityRecord[],
  allStates: StateRecord[]
) {
  return {
    cities: allCities.filter((c) => c.countryIso2 === countryIso2),
    states: allStates.filter((s) => s.countryIso2 === countryIso2),
  };
}
