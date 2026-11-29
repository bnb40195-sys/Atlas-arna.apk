import {
  CountryRecord,
  StateRecord,
  CityRecord,
  LanguageCode,
} from '../types/atlas';
import { WORLD_234_TUPLES } from './world234';
import { WORLD_234_WIKI_FACTS } from './world234WikiFacts';
import { EXTRA_WORLD_CITIES } from './worldCitiesData';
import { CONTINENT_AR } from './i18n';

export const LANGUAGE_LABELS: Record<LanguageCode, { label: string; native: string }> = {
  ar: { label: 'Arabic', native: 'العربية' },
  en: { label: 'English', native: 'English' },
  de: { label: 'German', native: 'Deutsch' },
  fr: { label: 'French', native: 'Français' },
  es: { label: 'Spanish', native: 'Español' },
};

function makeDisplayNames(locale: string): Intl.DisplayNames | null {
  try {
    return typeof Intl !== 'undefined' && Intl.DisplayNames
      ? new Intl.DisplayNames([locale], { type: 'region' })
      : null;
  } catch {
    return null;
  }
}

const dnDe = makeDisplayNames('de');
const dnFr = makeDisplayNames('fr');
const dnEs = makeDisplayNames('es');

function regionName(dn: Intl.DisplayNames | null, iso2: string, fallback: string): string {
  if (!dn) return fallback;
  try {
    return dn.of(iso2.toUpperCase()) || fallback;
  } catch {
    return fallback;
  }
}

export const COUNTRIES_DATA: CountryRecord[] = WORLD_234_TUPLES.map(
  ([
    iso2,
    isoNumeric,
    continent,
    nameEn,
    nameAr,
    capitalEn,
    capitalAr,
    areaKm2,
    population,
    callingCode,
    lat,
    lng,
    isTerritory,
    parentAr,
    parentEn,
  ]) => {
    const deName = regionName(dnDe, iso2, nameEn);
    const frName = regionName(dnFr, iso2, nameEn);
    const esName = regionName(dnEs, iso2, nameEn);
    const wikiFact = WORLD_234_WIKI_FACTS[iso2];

    const contAr = CONTINENT_AR[continent];
    const baseSummaryAr = isTerritory && parentAr
      ? `${nameAr} هي جزيرة أو إقليم تابع لـ${parentAr} تقع في قارة ${contAr}، وعاصمتها ${capitalAr}.`
      : `${nameAr} دولة تقع في قارة ${contAr}، وعاصمتها ${capitalAr}.`;
    const baseSummaryEn = isTerritory && parentEn
      ? `${nameEn} is a dependent island or territory of ${parentEn} located in ${continent}, with ${capitalEn} as its capital.`
      : `${nameEn} is located in ${continent}, with ${capitalEn} as its capital.`;

    const summaryAr = wikiFact ? `${baseSummaryAr} ${wikiFact[17]}` : baseSummaryAr;
    const summaryEn = wikiFact ? `${baseSummaryEn} ${wikiFact[18]}` : baseSummaryEn;

    return {
      isoNumeric,
      iso2,
      name: nameEn,
      names: {
        ar: nameAr,
        en: nameEn,
        de: deName,
        fr: frName,
        es: esName,
      },
      capital: capitalEn,
      capitalLocalized: {
        ar: capitalAr,
        en: capitalEn,
        de: capitalEn,
        fr: capitalEn,
        es: capitalEn,
      },
      continent,
      areaKm2,
      population,
      callingCode,
      currency: wikiFact ? wikiFact[6] : '—',
      lat,
      lng,
      isTerritory,
      parentCountry:
        isTerritory && parentAr && parentEn
          ? { ar: parentAr, en: parentEn }
          : undefined,
      summary: {
        ar: summaryAr,
        en: summaryEn,
      },
    };
  }
);

export const STATES_DATA: StateRecord[] = [
  // Palestine
  { id: 'ps-wb', countryIso2: 'ps', name: 'West Bank', nameAr: 'الضفة الغربية', localName: 'الضفة الغربية', type: 'Region', typeAr: 'منطقة', capital: 'Ramallah', capitalAr: 'رام الله', population: 3256906, areaKm2: 5655, lat: 31.9, lng: 35.2 },
  { id: 'ps-gz', countryIso2: 'ps', name: 'Gaza Strip', nameAr: 'قطاع غزة', localName: 'قطاع غزة', type: 'Region', typeAr: 'قطاع', capital: 'Gaza', capitalAr: 'غزة', population: 2226544, areaKm2: 365, lat: 31.42, lng: 34.37 },
  // Saudi Arabia
  { id: 'sa-riyadh', countryIso2: 'sa', name: 'Riyadh Province', nameAr: 'منطقة الرياض', localName: 'منطقة الرياض', type: 'Province', typeAr: 'منطقة', capital: 'Riyadh', capitalAr: 'الرياض', population: 8591748, areaKm2: 404240, lat: 24.7136, lng: 46.6753 },
  { id: 'sa-makkah', countryIso2: 'sa', name: 'Makkah Province', nameAr: 'منطقة مكة المكرمة', localName: 'منطقة مكة المكرمة', type: 'Province', typeAr: 'منطقة', capital: 'Makkah', capitalAr: 'مكة المكرمة', population: 8021463, areaKm2: 153128, lat: 21.3891, lng: 39.8579 },
  { id: 'sa-eastern', countryIso2: 'sa', name: 'Eastern Province', nameAr: 'المنطقة الشرقية', localName: 'المنطقة الشرقية', type: 'Province', typeAr: 'منطقة', capital: 'Dammam', capitalAr: 'الدمام', population: 5125254, areaKm2: 672522, lat: 26.4207, lng: 50.0888 },
  { id: 'sa-madinah', countryIso2: 'sa', name: 'Al-Madinah Province', nameAr: 'منطقة المدينة المنورة', localName: 'منطقة المدينة المنورة', type: 'Province', typeAr: 'منطقة', capital: 'Madinah', capitalAr: 'المدينة المنورة', population: 2137983, areaKm2: 151990, lat: 24.5247, lng: 39.5692 },
  // UAE
  { id: 'ae-ad', countryIso2: 'ae', name: 'Abu Dhabi', nameAr: 'إمارة أبو ظبي', localName: 'إمارة أبو ظبي', type: 'Emirate', typeAr: 'إمارة', capital: 'Abu Dhabi', capitalAr: 'أبو ظبي', population: 2908173, areaKm2: 67340, lat: 24.4539, lng: 54.3773 },
  { id: 'ae-du', countryIso2: 'ae', name: 'Dubai', nameAr: 'إمارة دبي', localName: 'إمارة دبي', type: 'Emirate', typeAr: 'إمارة', capital: 'Dubai', capitalAr: 'دبي', population: 3550000, areaKm2: 4114, lat: 25.2048, lng: 55.2708 },
  { id: 'ae-shj', countryIso2: 'ae', name: 'Sharjah', nameAr: 'إمارة الشارقة', localName: 'إمارة الشارقة', type: 'Emirate', typeAr: 'إمارة', capital: 'Sharjah', capitalAr: 'الشارقة', population: 1800000, areaKm2: 2590, lat: 25.3463, lng: 55.4209 },
  // Egypt
  { id: 'eg-cairo', countryIso2: 'eg', name: 'Cairo Governorate', nameAr: 'محافظة القاهرة', localName: 'محافظة القاهرة', type: 'Governorate', typeAr: 'محافظة', capital: 'Cairo', capitalAr: 'القاهرة', population: 10200000, areaKm2: 3085, lat: 30.0444, lng: 31.2357 },
  { id: 'eg-alex', countryIso2: 'eg', name: 'Alexandria Governorate', nameAr: 'محافظة الإسكندرية', localName: 'محافظة الإسكندرية', type: 'Governorate', typeAr: 'محافظة', capital: 'Alexandria', capitalAr: 'الإسكندرية', population: 5480000, areaKm2: 2300, lat: 31.2001, lng: 29.9187 },
  { id: 'eg-giza', countryIso2: 'eg', name: 'Giza Governorate', nameAr: 'محافظة الجيزة', localName: 'محافظة الجيزة', type: 'Governorate', typeAr: 'محافظة', capital: 'Giza', capitalAr: 'الجيزة', population: 9400000, areaKm2: 13184, lat: 30.0131, lng: 31.2089 },
  // Somalia (unified regions)
  { id: 'so-bn', countryIso2: 'so', name: 'Banaadir', nameAr: 'إقليم بنادر', localName: 'Banaadir', type: 'Region', typeAr: 'إقليم', capital: 'Mogadishu', capitalAr: 'مقديشو', population: 2600000, areaKm2: 370, lat: 2.0469, lng: 45.3182 },
  { id: 'so-wg', countryIso2: 'so', name: 'Woqooyi Galbeed', nameAr: 'إقليم وقوي غلبيد', localName: 'Woqooyi Galbeed', type: 'Region', typeAr: 'إقليم', capital: 'Hargeisa', capitalAr: 'هرجيسا', population: 1242000, areaKm2: 28836, lat: 9.56, lng: 44.065 },
  // Morocco
  { id: 'ma-cas', countryIso2: 'ma', name: 'Casablanca-Settat', nameAr: 'جهة الدار البيضاء - سطات', localName: 'الدار البيضاء - سطات', type: 'Region', typeAr: 'جهة', capital: 'Casablanca', capitalAr: 'الدار البيضاء', population: 7600000, areaKm2: 19448, lat: 33.5731, lng: -7.5898 },
  { id: 'ma-mar', countryIso2: 'ma', name: 'Marrakesh-Safi', nameAr: 'جهة مراكش - آسفي', localName: 'مراكش - آسفي', type: 'Region', typeAr: 'جهة', capital: 'Marrakesh', capitalAr: 'مراكش', population: 4800000, areaKm2: 39167, lat: 31.6295, lng: -7.9811 },
  // Western Sahara
  { id: 'eh-lsh', countryIso2: 'eh', name: 'Saguia el-Hamra', nameAr: 'الساقية الحمراء', localName: 'الساقية الحمراء', type: 'Region', typeAr: 'إقليم', capital: 'El Aaiún', capitalAr: 'العيون', population: 367758, areaKm2: 140018, lat: 27.1536, lng: -13.2033 },
  { id: 'eh-od', countryIso2: 'eh', name: 'Río de Oro', nameAr: 'وادي الذهب', localName: 'وادي الذهب', type: 'Region', typeAr: 'إقليم', capital: 'Dakhla', capitalAr: 'الداخلة', population: 142955, areaKm2: 125982, lat: 23.6848, lng: -15.958 },
  // Germany
  { id: 'de-by', countryIso2: 'de', name: 'Bavaria', nameAr: 'بافاريا', localName: 'Bayern', type: 'State', typeAr: 'ولاية', capital: 'Munich', capitalAr: 'ميونخ', population: 13369393, areaKm2: 70541, lat: 48.7904, lng: 11.4979 },
  { id: 'de-bw', countryIso2: 'de', name: 'Baden-Württemberg', nameAr: 'بادن-فورتمبيرغ', localName: 'Baden-Württemberg', type: 'State', typeAr: 'ولاية', capital: 'Stuttgart', capitalAr: 'شتوتغارت', population: 11280257, areaKm2: 35751, lat: 48.6616, lng: 9.3501 },
  { id: 'de-nw', countryIso2: 'de', name: 'North Rhine-Westphalia', nameAr: 'شمال الراين-وستفاليا', localName: 'Nordrhein-Westfalen', type: 'State', typeAr: 'ولاية', capital: 'Düsseldorf', capitalAr: 'دوسلدورف', population: 18139116, areaKm2: 34112, lat: 51.4332, lng: 7.6616 },
  { id: 'de-be', countryIso2: 'de', name: 'Berlin', nameAr: 'برلين', localName: 'Berlin', type: 'City-State', typeAr: 'ولاية مدينة', capital: 'Berlin', capitalAr: 'برلين', population: 3755251, areaKm2: 891, lat: 52.52, lng: 13.405 },
  // United States
  { id: 'us-ca', countryIso2: 'us', name: 'California', nameAr: 'كاليفورنيا', localName: 'California', type: 'State', typeAr: 'ولاية', capital: 'Sacramento', capitalAr: 'ساكرامنتو', population: 38965193, areaKm2: 423970, lat: 36.7783, lng: -119.4179 },
  { id: 'us-tx', countryIso2: 'us', name: 'Texas', nameAr: 'تكساس', localName: 'Texas', type: 'State', typeAr: 'ولاية', capital: 'Austin', capitalAr: 'أوستن', population: 30503301, areaKm2: 695662, lat: 31.9686, lng: -99.9018 },
  { id: 'us-ny', countryIso2: 'us', name: 'New York', nameAr: 'نيويورك', localName: 'New York', type: 'State', typeAr: 'ولاية', capital: 'Albany', capitalAr: 'ألباني', population: 19571216, areaKm2: 141297, lat: 43.2994, lng: -74.2179 },
  { id: 'us-fl', countryIso2: 'us', name: 'Florida', nameAr: 'فلوريدا', localName: 'Florida', type: 'State', typeAr: 'ولاية', capital: 'Tallahassee', capitalAr: 'تالاهاسي', population: 22610726, areaKm2: 170312, lat: 27.6648, lng: -81.5158 },
  // Canada
  { id: 'ca-on', countryIso2: 'ca', name: 'Ontario', nameAr: 'أونتاريو', localName: 'Ontario', type: 'Province', typeAr: 'مقاطعة', capital: 'Toronto', capitalAr: 'تورونتو', population: 15801768, areaKm2: 1076395, lat: 51.2538, lng: -85.3232 },
  { id: 'ca-qc', countryIso2: 'ca', name: 'Quebec', nameAr: 'كيبيك', localName: 'Québec', type: 'Province', typeAr: 'مقاطعة', capital: 'Quebec City', capitalAr: 'مدينة كيبيك', population: 8948540, areaKm2: 1542056, lat: 52.9399, lng: -73.5491 },
  // France, Spain, Italy, Japan, Brazil, India, Australia
  { id: 'fr-idf', countryIso2: 'fr', name: 'Île-de-France', nameAr: 'إيل دو فرانس', localName: 'Île-de-France', type: 'Region', typeAr: 'منطقة', capital: 'Paris', capitalAr: 'باريس', population: 12380964, areaKm2: 12011, lat: 48.8499, lng: 2.637 },
  { id: 'es-ct', countryIso2: 'es', name: 'Catalonia', nameAr: 'كتالونيا', localName: 'Catalunya', type: 'Autonomous Community', typeAr: 'إقليم', capital: 'Barcelona', capitalAr: 'برشلونة', population: 7901963, areaKm2: 32114, lat: 41.5912, lng: 1.5209 },
  { id: 'es-an', countryIso2: 'es', name: 'Andalusia', nameAr: 'الأندلس', localName: 'Andalucía', type: 'Autonomous Community', typeAr: 'إقليم', capital: 'Seville', capitalAr: 'إشبيلية', population: 8584147, areaKm2: 87268, lat: 37.5443, lng: -4.7278 },
  { id: 'it-lom', countryIso2: 'it', name: 'Lombardy', nameAr: 'لومبارديا', localName: 'Lombardia', type: 'Region', typeAr: 'إقليم', capital: 'Milan', capitalAr: 'ميلانو', population: 9976509, areaKm2: 23844, lat: 45.4791, lng: 9.8452 },
  { id: 'jp-13', countryIso2: 'jp', name: 'Tokyo Metropolis', nameAr: 'محافظة طوكيو', localName: '東京都', type: 'Prefecture', typeAr: 'محافظة', capital: 'Shinjuku', capitalAr: 'شينجوكو', population: 14094034, areaKm2: 2194, lat: 35.6762, lng: 139.6503 },
  { id: 'br-sp', countryIso2: 'br', name: 'São Paulo', nameAr: 'ولاية ساو باولو', localName: 'São Paulo', type: 'State', typeAr: 'ولاية', capital: 'São Paulo', capitalAr: 'ساو باولو', population: 44411238, areaKm2: 248219, lat: -23.5505, lng: -46.6333 },
  { id: 'in-mh', countryIso2: 'in', name: 'Maharashtra', nameAr: 'ماهاراشترا', localName: 'महाराष्ट्र', type: 'State', typeAr: 'ولاية', capital: 'Mumbai', capitalAr: 'مومباي', population: 126385000, areaKm2: 307713, lat: 19.7515, lng: 75.7139 },
  { id: 'au-nsw', countryIso2: 'au', name: 'New South Wales', nameAr: 'نيوساوث ويلز', localName: 'New South Wales', type: 'State', typeAr: 'ولاية', capital: 'Sydney', capitalAr: 'سيدني', population: 8339347, areaKm2: 801150, lat: -31.2532, lng: 146.9211 },
];

const BASE_CITIES: CityRecord[] = [
  { id: 'city-jerusalem', countryIso2: 'ps', stateName: 'القدس', name: 'Jerusalem', names: { ar: 'القدس', en: 'Jerusalem', de: 'Jerusalem', fr: 'Jérusalem', es: 'Jerusalén' }, population: 981711, lat: 31.7683, lng: 35.2137, isCapital: true, elevationM: 754 },
  { id: 'city-gaza', countryIso2: 'ps', stateName: 'قطاع غزة', name: 'Gaza', names: { ar: 'غزة', en: 'Gaza', de: 'Gaza', fr: 'Gaza', es: 'Gaza' }, population: 750000, lat: 31.5017, lng: 34.4668, isCapital: false, elevationM: 14 },
  { id: 'city-ramallah', countryIso2: 'ps', stateName: 'الضفة الغربية', name: 'Ramallah', names: { ar: 'رام الله', en: 'Ramallah', de: 'Ramallah', fr: 'Ramallah', es: 'Ramala' }, population: 44500, lat: 31.9038, lng: 35.2034, isCapital: false, elevationM: 880 },
  { id: 'city-riyadh', countryIso2: 'sa', stateName: 'منطقة الرياض', name: 'Riyadh', names: { ar: 'الرياض', en: 'Riyadh', de: 'Riad', fr: 'Riyad', es: 'Riad' }, population: 7676654, lat: 24.7136, lng: 46.6753, isCapital: true, elevationM: 612 },
  { id: 'city-jeddah', countryIso2: 'sa', stateName: 'منطقة مكة المكرمة', name: 'Jeddah', names: { ar: 'جدة', en: 'Jeddah', de: 'Dschidda', fr: 'Djeddah', es: 'Yeda' }, population: 4697000, lat: 21.4858, lng: 39.1925, isCapital: false, elevationM: 12 },
  { id: 'city-makkah', countryIso2: 'sa', stateName: 'منطقة مكة المكرمة', name: 'Makkah', names: { ar: 'مكة المكرمة', en: 'Makkah', de: 'Mekka', fr: 'La Mecque', es: 'La Meca' }, population: 2427924, lat: 21.3891, lng: 39.8579, isCapital: false, elevationM: 277 },
  { id: 'city-madinah', countryIso2: 'sa', stateName: 'منطقة المدينة المنورة', name: 'Madinah', names: { ar: 'المدينة المنورة', en: 'Madinah', de: 'Medina', fr: 'Médine', es: 'Medina' }, population: 1488782, lat: 24.5247, lng: 39.5692, isCapital: false, elevationM: 608 },
  { id: 'city-dammam', countryIso2: 'sa', stateName: 'المنطقة الشرقية', name: 'Dammam', names: { ar: 'الدمام', en: 'Dammam', de: 'Dammam', fr: 'Dammam', es: 'Dammam' }, population: 1532326, lat: 26.4207, lng: 50.0888, isCapital: false, elevationM: 10 },
  { id: 'city-dubai', countryIso2: 'ae', stateName: 'إمارة دبي', name: 'Dubai', names: { ar: 'دبي', en: 'Dubai', de: 'Dubai', fr: 'Dubaï', es: 'Dubái' }, population: 3550000, lat: 25.2048, lng: 55.2708, isCapital: false, elevationM: 5 },
  { id: 'city-abudhabi', countryIso2: 'ae', stateName: 'إمارة أبو ظبي', name: 'Abu Dhabi', names: { ar: 'أبو ظبي', en: 'Abu Dhabi', de: 'Abu Dhabi', fr: 'Abou Dabi', es: 'Abu Dabi' }, population: 1570000, lat: 24.4539, lng: 54.3773, isCapital: true, elevationM: 27 },
  { id: 'city-cairo', countryIso2: 'eg', stateName: 'محافظة القاهرة', name: 'Cairo', names: { ar: 'القاهرة', en: 'Cairo', de: 'Kairo', fr: 'Le Caire', es: 'El Cairo' }, population: 10230350, lat: 30.0444, lng: 31.2357, isCapital: true, elevationM: 23 },
  { id: 'city-alexandria', countryIso2: 'eg', stateName: 'محافظة الإسكندرية', name: 'Alexandria', names: { ar: 'الإسكندرية', en: 'Alexandria', de: 'Alexandria', fr: 'Alexandrie', es: 'Alejandría' }, population: 5480000, lat: 31.2001, lng: 29.9187, isCapital: false, elevationM: 5 },
  { id: 'city-amman', countryIso2: 'jo', stateName: 'محافظة العاصمة', name: 'Amman', names: { ar: 'عمّان', en: 'Amman', de: 'Amman', fr: 'Amman', es: 'Amán' }, population: 4061150, lat: 31.9454, lng: 35.9284, isCapital: true, elevationM: 776 },
  { id: 'city-doha', countryIso2: 'qa', stateName: 'الدوحة', name: 'Doha', names: { ar: 'الدوحة', en: 'Doha', de: 'Doha', fr: 'Doha', es: 'Doha' }, population: 1186023, lat: 25.2854, lng: 51.531, isCapital: true, elevationM: 10 },
  { id: 'city-kuwait', countryIso2: 'kw', stateName: 'العاصمة', name: 'Kuwait City', names: { ar: 'مدينة الكويت', en: 'Kuwait City', de: 'Kuwait-Stadt', fr: 'Koweït', es: 'Ciudad de Kuwait' }, population: 3265000, lat: 29.3759, lng: 47.9774, isCapital: true, elevationM: 16 },
  { id: 'city-manama', countryIso2: 'bh', stateName: 'العاصمة', name: 'Manama', names: { ar: 'المنامة', en: 'Manama', de: 'Manama', fr: 'Manama', es: 'Manama' }, population: 727000, lat: 26.2285, lng: 50.586, isCapital: true, elevationM: 10 },
  { id: 'city-muscat', countryIso2: 'om', stateName: 'محافظة مسقط', name: 'Muscat', names: { ar: 'مسقط', en: 'Muscat', de: 'Maskat', fr: 'Mascate', es: 'Mascate' }, population: 1421409, lat: 23.588, lng: 58.3829, isCapital: true, elevationM: 69 },
  { id: 'city-sanaa', countryIso2: 'ye', stateName: 'أمانة العاصمة', name: "Sana'a", names: { ar: 'صنعاء', en: "Sana'a", de: 'Sanaa', fr: 'Sanaa', es: 'Saná' }, population: 3292000, lat: 15.3694, lng: 44.191, isCapital: true, elevationM: 2250 },
  { id: 'city-baghdad', countryIso2: 'iq', stateName: 'محافظة بغداد', name: 'Baghdad', names: { ar: 'بغداد', en: 'Baghdad', de: 'Bagdad', fr: 'Bagdad', es: 'Bagdad' }, population: 8126755, lat: 33.3152, lng: 44.3661, isCapital: true, elevationM: 34 },
  { id: 'city-damascus', countryIso2: 'sy', stateName: 'محافظة دمشق', name: 'Damascus', names: { ar: 'دمشق', en: 'Damascus', de: 'Damaskus', fr: 'Damas', es: 'Damasco' }, population: 2584000, lat: 33.5138, lng: 36.2765, isCapital: true, elevationM: 680 },
  { id: 'city-beirut', countryIso2: 'lb', stateName: 'محافظة بيروت', name: 'Beirut', names: { ar: 'بيروت', en: 'Beirut', de: 'Beirut', fr: 'Beyrouth', es: 'Beirut' }, population: 2421354, lat: 33.8938, lng: 35.5018, isCapital: true, elevationM: 55 },
  { id: 'city-casablanca', countryIso2: 'ma', stateName: 'جهة الدار البيضاء - سطات', name: 'Casablanca', names: { ar: 'الدار البيضاء', en: 'Casablanca', de: 'Casablanca', fr: 'Casablanca', es: 'Casablanca' }, population: 3890000, lat: 33.5731, lng: -7.5898, isCapital: false, elevationM: 50 },
  { id: 'city-rabat', countryIso2: 'ma', stateName: 'الرباط سلا القنيطرة', name: 'Rabat', names: { ar: 'الرباط', en: 'Rabat', de: 'Rabat', fr: 'Rabat', es: 'Rabat' }, population: 1932000, lat: 34.0209, lng: -6.8416, isCapital: true, elevationM: 53 },
  { id: 'city-algiers', countryIso2: 'dz', stateName: 'ولاية الجزائر', name: 'Algiers', names: { ar: 'الجزائر', en: 'Algiers', de: 'Algier', fr: 'Alger', es: 'Argel' }, population: 2916000, lat: 36.7538, lng: 3.0588, isCapital: true, elevationM: 50 },
  { id: 'city-tunis', countryIso2: 'tn', stateName: 'ولاية تونس', name: 'Tunis', names: { ar: 'تونس', en: 'Tunis', de: 'Tunis', fr: 'Tunis', es: 'Túnez' }, population: 2475000, lat: 36.8065, lng: 10.1815, isCapital: true, elevationM: 4 },
  { id: 'city-tripoli', countryIso2: 'ly', stateName: 'طرابلس', name: 'Tripoli', names: { ar: 'طرابلس', en: 'Tripoli', de: 'Tripolis', fr: 'Tripoli', es: 'Trípoli' }, population: 1184000, lat: 32.8872, lng: 13.1913, isCapital: true, elevationM: 81 },
  { id: 'city-elaaiun', countryIso2: 'eh', stateName: 'الساقية الحمراء', name: 'El Aaiún', names: { ar: 'العيون', en: 'El Aaiún', de: 'El Aaiún', fr: 'Laâyoune', es: 'El Aaiún' }, population: 217732, lat: 27.1536, lng: -13.2033, isCapital: true, elevationM: 68 },
  { id: 'city-dakhla', countryIso2: 'eh', stateName: 'وادي الذهب', name: 'Dakhla', names: { ar: 'الداخلة', en: 'Dakhla', de: 'Dakhla', fr: 'Dakhla', es: 'Dajla' }, population: 106277, lat: 23.6848, lng: -15.958, isCapital: false, elevationM: 11 },
  { id: 'city-smara', countryIso2: 'eh', stateName: 'الساقية الحمراء', name: 'Smara', names: { ar: 'السمارة', en: 'Smara', de: 'Smara', fr: 'Smara', es: 'Esmara' }, population: 57035, lat: 26.7384, lng: -11.6719, isCapital: false, elevationM: 460 },
  { id: 'city-khartoum', countryIso2: 'sd', stateName: 'ولاية الخرطوم', name: 'Khartoum', names: { ar: 'الخرطوم', en: 'Khartoum', de: 'Khartum', fr: 'Khartoum', es: 'Jartum' }, population: 6344000, lat: 15.5007, lng: 32.5599, isCapital: true, elevationM: 381 },
  { id: 'city-mogadishu', countryIso2: 'so', stateName: 'إقليم بنادر', name: 'Mogadishu', names: { ar: 'مقديشو', en: 'Mogadishu', de: 'Mogadischu', fr: 'Mogadiscio', es: 'Mogadiscio' }, population: 2610000, lat: 2.0469, lng: 45.3182, isCapital: true, elevationM: 9 },
  { id: 'city-hargeisa', countryIso2: 'so', stateName: 'إقليم وقوي غلبيد', name: 'Hargeisa', names: { ar: 'هرجيسا', en: 'Hargeisa', de: 'Hargeysa', fr: 'Hargeisa', es: 'Hargeisa' }, population: 1200000, lat: 9.56, lng: 44.065, isCapital: false, elevationM: 1334 },
  { id: 'city-berlin', countryIso2: 'de', stateName: 'برلين', name: 'Berlin', names: { ar: 'برلين', en: 'Berlin', de: 'Berlin', fr: 'Berlin', es: 'Berlín' }, population: 3755251, lat: 52.52, lng: 13.405, isCapital: true, elevationM: 34 },
  { id: 'city-munich', countryIso2: 'de', stateName: 'بافاريا', name: 'Munich', names: { ar: 'ميونخ', en: 'Munich', de: 'München', fr: 'Munich', es: 'Múnich' }, population: 1512491, lat: 48.1351, lng: 11.582, isCapital: false, elevationM: 519 },
  { id: 'city-london', countryIso2: 'gb', stateName: 'لندن الكبرى', name: 'London', names: { ar: 'لندن', en: 'London', de: 'London', fr: 'Londres', es: 'Londres' }, population: 8982000, lat: 51.5072, lng: -0.1276, isCapital: true, elevationM: 11 },
  { id: 'city-paris', countryIso2: 'fr', stateName: 'إيل دو فرانس', name: 'Paris', names: { ar: 'باريس', en: 'Paris', de: 'Paris', fr: 'Paris', es: 'París' }, population: 2161000, lat: 48.8566, lng: 2.3522, isCapital: true, elevationM: 35 },
  { id: 'city-madrid', countryIso2: 'es', stateName: 'مدريد', name: 'Madrid', names: { ar: 'مدريد', en: 'Madrid', de: 'Madrid', fr: 'Madrid', es: 'Madrid' }, population: 3223334, lat: 40.4168, lng: -3.7038, isCapital: true, elevationM: 657 },
  { id: 'city-barcelona', countryIso2: 'es', stateName: 'كتالونيا', name: 'Barcelona', names: { ar: 'برشلونة', en: 'Barcelona', de: 'Barcelona', fr: 'Barcelone', es: 'Barcelona' }, population: 1620343, lat: 41.3874, lng: 2.1686, isCapital: false, elevationM: 12 },
  { id: 'city-rome', countryIso2: 'it', stateName: 'لاتسيو', name: 'Rome', names: { ar: 'روما', en: 'Rome', de: 'Rom', fr: 'Rome', es: 'Roma' }, population: 2873000, lat: 41.9028, lng: 12.4964, isCapital: true, elevationM: 21 },
  { id: 'city-istanbul', countryIso2: 'tr', stateName: 'إسطنبول', name: 'Istanbul', names: { ar: 'إسطنبول', en: 'Istanbul', de: 'Istanbul', fr: 'Istanbul', es: 'Estambul' }, population: 15840900, lat: 41.0082, lng: 28.9784, isCapital: false, elevationM: 40 },
  { id: 'city-ankara', countryIso2: 'tr', stateName: 'أنقرة', name: 'Ankara', names: { ar: 'أنقرة', en: 'Ankara', de: 'Ankara', fr: 'Ankara', es: 'Ankara' }, population: 5747325, lat: 39.9334, lng: 32.8597, isCapital: true, elevationM: 938 },
  { id: 'city-moscow', countryIso2: 'ru', stateName: 'موسكو', name: 'Moscow', names: { ar: 'موسكو', en: 'Moscow', de: 'Moskau', fr: 'Moscou', es: 'Moscú' }, population: 13104177, lat: 55.7558, lng: 37.6173, isCapital: true, elevationM: 156 },
  { id: 'city-nyc', countryIso2: 'us', stateName: 'نيويورك', name: 'New York City', names: { ar: 'نيويورك', en: 'New York City', de: 'New York City', fr: 'New York', es: 'Nueva York' }, population: 8335897, lat: 40.7128, lng: -74.006, isCapital: false, elevationM: 10 },
  { id: 'city-dc', countryIso2: 'us', stateName: 'مقاطعة كولومبيا', name: 'Washington, D.C.', names: { ar: 'واشنطن العاصمة', en: 'Washington, D.C.', de: 'Washington, D.C.', fr: 'Washington', es: 'Washington D. C.' }, population: 678972, lat: 38.9072, lng: -77.0369, isCapital: true, elevationM: 125 },
  { id: 'city-toronto', countryIso2: 'ca', stateName: 'أونتاريو', name: 'Toronto', names: { ar: 'تورونتو', en: 'Toronto', de: 'Toronto', fr: 'Toronto', es: 'Toronto' }, population: 2794356, lat: 43.6532, lng: -79.3832, isCapital: false, elevationM: 76 },
  { id: 'city-mexico', countryIso2: 'mx', stateName: 'مكسيكو سيتي', name: 'Mexico City', names: { ar: 'مكسيكو سيتي', en: 'Mexico City', de: 'Mexiko-Stadt', fr: 'Mexico', es: 'Ciudad de México' }, population: 9209944, lat: 19.4326, lng: -99.1332, isCapital: true, elevationM: 2240 },
  { id: 'city-saopaulo', countryIso2: 'br', stateName: 'ساو باولو', name: 'São Paulo', names: { ar: 'ساو باولو', en: 'São Paulo', de: 'São Paulo', fr: 'São Paulo', es: 'São Paulo' }, population: 11451245, lat: -23.5505, lng: -46.6333, isCapital: false, elevationM: 760 },
  { id: 'city-buenosaires', countryIso2: 'ar', stateName: 'بوينس آيرس', name: 'Buenos Aires', names: { ar: 'بوينس آيرس', en: 'Buenos Aires', de: 'Buenos Aires', fr: 'Buenos Aires', es: 'Buenos Aires' }, population: 3120612, lat: -34.6037, lng: -58.3816, isCapital: true, elevationM: 25 },
  { id: 'city-tokyo', countryIso2: 'jp', stateName: 'محافظة طوكيو', name: 'Tokyo', names: { ar: 'طوكيو', en: 'Tokyo', de: 'Tokio', fr: 'Tokyo', es: 'Tokio' }, population: 14094034, lat: 35.6762, lng: 139.6503, isCapital: true, elevationM: 40 },
  { id: 'city-seoul', countryIso2: 'kr', stateName: 'سيول', name: 'Seoul', names: { ar: 'سيول', en: 'Seoul', de: 'Seoul', fr: 'Séoul', es: 'Seúl' }, population: 9411000, lat: 37.5665, lng: 126.978, isCapital: true, elevationM: 38 },
  { id: 'city-beijing', countryIso2: 'cn', stateName: 'بكين', name: 'Beijing', names: { ar: 'بكين', en: 'Beijing', de: 'Peking', fr: 'Pékin', es: 'Pekín' }, population: 21843000, lat: 39.9042, lng: 116.4074, isCapital: true, elevationM: 43 },
  { id: 'city-shanghai', countryIso2: 'cn', stateName: 'شنغهاي', name: 'Shanghai', names: { ar: 'شنغهاي', en: 'Shanghai', de: 'Shanghai', fr: 'Shanghai', es: 'Shanghái' }, population: 24870895, lat: 31.2304, lng: 121.4737, isCapital: false, elevationM: 4 },
  { id: 'city-mumbai', countryIso2: 'in', stateName: 'ماهاراشترا', name: 'Mumbai', names: { ar: 'مومباي', en: 'Mumbai', de: 'Mumbai', fr: 'Bombay', es: 'Bombay' }, population: 12442373, lat: 19.076, lng: 72.8777, isCapital: false, elevationM: 14 },
  { id: 'city-delhi', countryIso2: 'in', stateName: 'دلهي', name: 'New Delhi', names: { ar: 'نيودلهي', en: 'New Delhi', de: 'Neu-Delhi', fr: 'New Delhi', es: 'Nueva Delhi' }, population: 16787941, lat: 28.6139, lng: 77.209, isCapital: true, elevationM: 216 },
  { id: 'city-singapore', countryIso2: 'sg', stateName: 'سنغافورة', name: 'Singapore', names: { ar: 'سنغافورة', en: 'Singapore', de: 'Singapur', fr: 'Singapour', es: 'Singapur' }, population: 5917600, lat: 1.3521, lng: 103.8198, isCapital: true, elevationM: 15 },
  { id: 'city-bangkok', countryIso2: 'th', stateName: 'بانكوك', name: 'Bangkok', names: { ar: 'بانكوك', en: 'Bangkok', de: 'Bangkok', fr: 'Bangkok', es: 'Bangkok' }, population: 10539000, lat: 13.7563, lng: 100.5018, isCapital: true, elevationM: 2 },
  { id: 'city-jakarta', countryIso2: 'id', stateName: 'جاكرتا', name: 'Jakarta', names: { ar: 'جاكرتا', en: 'Jakarta', de: 'Jakarta', fr: 'Jakarta', es: 'Yakarta' }, population: 10562088, lat: -6.2088, lng: 106.8456, isCapital: true, elevationM: 8 },
  { id: 'city-sydney', countryIso2: 'au', stateName: 'نيوساوث ويلز', name: 'Sydney', names: { ar: 'سيدني', en: 'Sydney', de: 'Sydney', fr: 'Sydney', es: 'Sídney' }, population: 5312163, lat: -33.8688, lng: 151.2093, isCapital: false, elevationM: 19 },
  { id: 'city-lagos', countryIso2: 'ng', stateName: 'لاغوس', name: 'Lagos', names: { ar: 'لاغوس', en: 'Lagos', de: 'Lagos', fr: 'Lagos', es: 'Lagos' }, population: 15946000, lat: 6.5244, lng: 3.3792, isCapital: false, elevationM: 41 },
  { id: 'city-nairobi', countryIso2: 'ke', stateName: 'نيروبي', name: 'Nairobi', names: { ar: 'نيروبي', en: 'Nairobi', de: 'Nairobi', fr: 'Nairobi', es: 'Nairobi' }, population: 4397073, lat: -1.2921, lng: 36.8219, isCapital: true, elevationM: 1795 },
];

export const CITIES_DATA: CityRecord[] = (() => {
  const seen = new Set<string>();
  const combined: CityRecord[] = [];
  for (const city of [...BASE_CITIES, ...EXTRA_WORLD_CITIES]) {
    if (!seen.has(city.id)) {
      seen.add(city.id);
      combined.push(city);
    }
  }
  return combined;
})();

export function formatArea(km2: number, uiLang: 'ar' | 'en' = 'ar'): string {
  const num = km2.toLocaleString('en-US');
  return uiLang === 'ar' ? `${num} كم²` : `${num} km²`;
}

export function formatPopulation(pop: number, uiLang: 'ar' | 'en' = 'ar'): string {
  if (pop >= 1_000_000_000) {
    const val = (pop / 1_000_000_000).toFixed(2);
    return uiLang === 'ar' ? `${val} مليار` : `${val}B`;
  }
  if (pop >= 1_000_000) {
    const val = (pop / 1_000_000).toFixed(2);
    return uiLang === 'ar' ? `${val} مليون` : `${val}M`;
  }
  return pop.toLocaleString('en-US');
}
