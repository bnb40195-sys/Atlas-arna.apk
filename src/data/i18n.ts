import { Continent, UiLanguage } from '../types/atlas';

export const CONTINENT_AR: Record<Continent, string> = {
  Asia: 'آسيا',
  Europe: 'أوروبا',
  Africa: 'أفريقيا',
  'North America': 'أمريكا الشمالية',
  'South America': 'أمريكا الجنوبية',
  Oceania: 'أوقيانوسيا',
};

export interface UiStrings {
  appName: string;
  appSubtitle: string;
  mapTitle: string;
  menu: {
    home: string;
    map: string;
    search: string;
    features: string;
    heritage: string;
    quiz: string;
    compass: string;
    preferences: string;
  };
  home: {
    heroTitle: string;
    heroDesc: string;
    openMapCta: string;
    quickThemeTitle: string;
    quickThemeDesc: string;
    sectionsTitle: string;
    sovereignCardDesc: string;
    islandsCardDesc: string;
    featuresCardDesc: string;
    heritageCardDesc: string;
    quizCardDesc: string;
    compassCardDesc: string;
    prefsCardDesc: string;
  };
  search: {
    title: string;
    countries: string;
    islands: string;
    states: string;
    cities: string;
    all: string;
    placeholderMenu: string;
    placeholderCountries: string;
    placeholderIslands: string;
    placeholderStates: string;
    placeholderCities: string;
    sortBy: string;
    sortName: string;
    sortPopulation: string;
    sortArea: string;
    transcontinentalChip: string;
    transcontinentalShort: string;
    capital: string;
    population: string;
    area: string;
    callingCode: string;
    currency: string;
    coordinates: string;
    elevation: string;
    status: string;
    nationalCapital: string;
    majorCity: string;
    dependentTerritory: string;
    sovereignCountry: string;
    belongsTo: string;
    showOnMap: string;
    wikipedia: string;
    noResults: string;
    countryLabel: string;
    islandLabel: string;
    cityLabel: string;
  };
  features: {
    title: string;
    searchPlaceholder: string;
    all: string;
    strait: string;
    ocean: string;
    passage: string;
    sea: string;
    river: string;
    lake: string;
    desert: string;
    forest: string;
    region: string;
    metrics: string;
    showOnMap: string;
  };
  heritage: {
    title: string;
    sitesTab: string;
    countriesTab: string;
    searchPlaceholder: string;
    archaeologicalSites: string;
    foundedBy: string;
    ancientRulers: string;
    era: string;
    showOnMap: string;
  };
  wiki: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    randomArticle: string;
    bookmarksTab: string;
    allArticlesTab: string;
    saveBookmark: string;
    savedBookmark: string;
    readOfflineWiki: string;
    tableOfContents: string;
    infoboxTitle: string;
    officialName: string;
    government: string;
    languages: string;
    currency: string;
    timezone: string;
    tld: string;
    drivingSide: string;
    drivingRight: string;
    drivingLeft: string;
    independence: string;
    climate: string;
    keyEconomy: string;
    sectionOverview: string;
    sectionGeography: string;
    sectionHistory: string;
    sectionDemographics: string;
    sectionEconomy: string;
    sectionCulture: string;
    sectionRelated: string;
    landBorders: string;
    noLandBorders: string;
    bordersCountUnit: string;
    fifaRanking: string;
    fifaUnranked: string;
    fifaPoints: string;
    fifaWorldRankShort: string;
    continentsSpanned: string;
    transcontinentalSection: string;
    nearbyCountries: string;
    nearbyNature: string;
    majorCitiesStates: string;
    noBookmarks: string;
  };
  map: {
    quickSearchPlaceholder: string;
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    myLocation: string;
    mapTheme: string;
    mapLayersTitle: string;
    customColorsTitle: string;
    oceanColor: string;
    landColor: string;
    borderColor: string;
    selectedColor: string;
    centerMap: string;
    cities: string;
    statesRegions: string;
    gpsAcquiring: string;
    gpsUnsupported: string;
    gpsDenied: string;
    gpsCentered: string;
    km: string;
    allCountriesCount: string;
    layerStraits: string;
    layerOceans: string;
    layerPassages: string;
    layerSeas: string;
    layerRivers: string;
    layerLakes: string;
    layerDeserts: string;
    layerForests: string;
    layerHeritage: string;
    layerIslands: string;
  };
  quiz: {
    title: string;
    modes: {
      country_to_flag: string;
      flag_to_country: string;
      country_to_capital: string;
      area: string;
      population: string;
      calling_codes: string;
    };
    best: string;
    played: string;
    notPlayed: string;
    question: string;
    score: string;
    streak: string;
    promptCountryToFlag: string;
    promptFlagToCountry: string;
    promptFlagToIsland: string;
    promptCapital: string;
    promptArea: string;
    promptPopulation: string;
    promptCallingCode: string;
    comparison: string;
    dialingPrefix: string;
    correct: string;
    incorrect: string;
    nextQuestion: string;
    finishQuiz: string;
    quizComplete: string;
    accuracy: string;
    bestStreak: string;
    reviewMissed: string;
    correctAnswer: string;
    playAgain: string;
    allQuizzes: string;
    settingsTitle: string;
    questionsCount: string;
    regionFilter: string;
    world: string;
    countriesSection: string;
    islandsSection: string;
    islands: string;
    done: string;
    statsTitle: string;
    statsDesc: string;
    close: string;
  };
  prefs: {
    title: string;
    uiThemeSection: string;
    uiTheme: string;
    uiThemeDesc: string;
    uiAccent: string;
    uiAccentDesc: string;
    generalSettings: string;
    fullScreen: string;
    fullScreenDesc: string;
    languageSettings: string;
    uiLanguage: string;
    uiLanguageDesc: string;
    mapLanguage: string;
    mapLanguageDesc: string;
    searchLanguage: string;
    searchLanguageDesc: string;
    wikiLanguage: string;
    wikiLanguageDesc: string;
    mapSettings: string;
    scaleBar: string;
    scaleBarDesc: string;
    mapTheme: string;
    mapThemeDesc: string;
    customMapColors: string;
    customMapColorsDesc: string;
    fontSize: string;
    fontSizeDesc: string;
    systemSettings: string;
    appInfo: string;
    appInfoDesc: string;
    locationSettings: string;
    locationSettingsDesc: string;
    resetStats: string;
    resetDone: string;
    enableGps: string;
    enabled: string;
    disabled: string;
    openMapLocate: string;
    datasetLabel: string;
    indexedEntries: string;
    applicationLabel: string;
  };
  pwa: {
    installApp: string;
    installIOS: string;
    iosGuideTitle: string;
    iosGuideStep1: string;
    iosGuideStep2: string;
    offlineBadge: string;
    offlineBanner: string;
    offlineReady: string;
    title: string;
    desc: string;
    vectorReady: string;
    ready: string;
    countriesCount: string;
    islandsCount: string;
    featuresCount: string;
    heritageCount: string;
    wikiCount: string;
    exportJson: string;
    exported: string;
    quickLang: string;
  };
}

export const UI_STRINGS: Record<UiLanguage, UiStrings> = {
  ar: {
    appName: 'أطلس الحضارات',
    appSubtitle: 'موسوعة الجغرافيا والتاريخ والآثار',
    mapTitle: 'الخريطة التفاعلية الشاملة',
    menu: {
      home: 'الرئيسية',
      map: 'الخريطة التفاعلية',
      search: 'الدول والجزر والمدن',
      features: 'المضائق والمحيطات والأنهار والطبيعة',
      heritage: 'المواقع الأثرية والتاريخ',
      quiz: 'الاختبارات الجغرافية',
      compass: 'البوصلة واتجاه القبلة',
      preferences: 'المظهر والتفضيلات',
    },
    home: {
      heroTitle: 'موسوعة العالم والحضارات في متناول يدك',
      heroDesc:
        'استكشف 196 دولة و40 جزيرة وإقليماً بموسوعة شاملة داخل قسم الدول، والمضائق والمحيطات والبحار والأنهار والبحيرات والصحاري والغابات والمواقع الأثرية وتاريخ كل بلد وحكامه في القدم.',
      openMapCta: 'استعراض الخريطة العالمية',
      quickThemeTitle: 'تخصيص ألوان الواجهة الرئيسية',
      quickThemeDesc: 'اختر السمة أو اللون المفضل للواجهة مباشرة',
      sectionsTitle: 'أقسام الأطلس',
      sovereignCardDesc: '196 دولة بموسوعة شاملة وبطاقات المعلومات والآثار والتاريخ',
      islandsCardDesc: '40 جزيرة وإقليماً تابعاً مستقلاً عن قائمة الدول',
      featuresCardDesc: 'مضائق، محيطات، ممرات، بحار، أنهار، بحيرات، صحاري وغابات العالم',
      heritageCardDesc: 'المواقع الأثرية، المؤسسون والدول الحاكمة قديماً لكل بلد',
      quizCardDesc: 'اختبر معلوماتك في الأعلام والعواصم والمساحات والسكان',
      compassCardDesc: 'بوصلة دقيقة لتحديد الشمال واتجاه القبلة وأي دولة على الخريطة',
      prefsCardDesc: 'تخصيص ألوان الخريطة والواجهة واللغات وإعدادات التطبيق',
    },
    search: {
      title: 'الدول والجزر والمدن',
      countries: 'الدول',
      islands: 'الجزر والأقاليم التابعة',
      states: 'الولايات والمناطق',
      cities: 'المدن العالمية',
      all: 'الكل',
      placeholderMenu: 'ابحث في الدول أو الجزر أو الولايات أو المدن...',
      placeholderCountries: 'ابحث في 196 دولة، العواصم، اللغات، العملات، الحضارات...',
      placeholderIslands: 'ابحث في 40 جزيرة وإقليماً تابعاً...',
      placeholderStates: 'ابحث في الولايات والمحافظات...',
      placeholderCities: 'ابحث في المدن العالمية...',
      sortBy: 'ترتيب النتائج حسب',
      sortName: 'الاسم',
      sortPopulation: 'عدد السكان',
      sortArea: 'المساحة',
      transcontinentalChip: 'دول تقع بين قارتين',
      transcontinentalShort: 'بين قارتين',
      capital: 'العاصمة',
      population: 'السكان',
      area: 'المساحة',
      callingCode: 'رمز الاتصال',
      currency: 'العملة',
      coordinates: 'الإحداثيات',
      elevation: 'الارتفاع',
      status: 'الصفة',
      nationalCapital: 'عاصمة وطنية',
      majorCity: 'مدينة رئيسية',
      dependentTerritory: 'جزيرة / إقليم تابع',
      sovereignCountry: 'دولة',
      belongsTo: 'يتبع لـ',
      showOnMap: 'عرض على الخريطة',
      wikipedia: 'الموسوعة الشاملة',
      noResults: 'لم يتم العثور على نتائج مطابقة.',
      countryLabel: 'دولة',
      islandLabel: 'جزيرة / إقليم',
      cityLabel: 'مدينة',
    },
    features: {
      title: 'المضائق والمحيطات والأنهار والطبيعة',
      searchPlaceholder: 'ابحث عن مضيق، محيط، ممر، بحر، نهر، بحيرة، صحراء أو غابة...',
      all: 'الكل',
      strait: 'المضائق',
      ocean: 'المحيطات',
      passage: 'الممرات والقنوات',
      sea: 'البحار',
      river: 'الأنهار',
      lake: 'البحيرات',
      desert: 'الصحاري',
      forest: 'الغابات',
      region: 'الموقع / النطاق',
      metrics: 'الأبعاد والمعلومات',
      showOnMap: 'تحديد على الخريطة',
    },
    heritage: {
      title: 'المواقع الأثرية وتاريخ الدول',
      sitesTab: 'أبرز المواقع الأثرية',
      countriesTab: 'سجل الحضارات (196 دولة)',
      searchPlaceholder: 'ابحث عن موقع أثري، دولة، مؤسس أو حضارة حاكمة...',
      archaeologicalSites: 'أبرز المواقع الأثرية',
      foundedBy: 'من أسّسه / الحضارات المؤسسة',
      ancientRulers: 'الدول والإمبراطوريات التي حكمته في القدم',
      era: 'الحقبة التاريخية',
      showOnMap: 'عرض على الخريطة',
    },
    wiki: {
      title: 'موسوعة الدول والحضارات',
      subtitle: 'الموسوعة الشاملة لجميع دول وجزر العالم (236 ملفاً)',
      searchPlaceholder: 'ابحث في الدول، العواصم، اللغات، العملات، الحضارات...',
      randomArticle: 'دولة عشوائية',
      bookmarksTab: 'المحفوظات',
      allArticlesTab: 'الكل (236)',
      saveBookmark: 'حفظ في المفضلة',
      savedBookmark: 'محفوظة',
      readOfflineWiki: 'الموسوعة الكاملة للدولة',
      tableOfContents: 'محتويات الملف الموسوعي',
      infoboxTitle: 'البطاقة الموسوعية',
      officialName: 'الاسم الرسمي',
      government: 'نظام الحكم',
      languages: 'اللغات الرسمية',
      currency: 'العملة',
      timezone: 'المنطقة الزمنية',
      tld: 'نطاق الإنترنت',
      drivingSide: 'جهة القيادة',
      drivingRight: 'اليمين',
      drivingLeft: 'اليسار',
      independence: 'التأسيس / الاستقلال',
      climate: 'المناخ',
      keyEconomy: 'القطاعات الاقتصادية',
      sectionOverview: '1. مقدمة عامة',
      sectionGeography: '2. الجغرافيا والمناخ',
      sectionHistory: '3. التاريخ والحضارة والمؤسسون',
      sectionDemographics: '4. السكان واللغات',
      sectionEconomy: '5. الاقتصاد والبنية التحتية',
      sectionCulture: '6. الثقافة والمواقع الأثرية',
      sectionRelated: '7. الحدود البرية والروابط ذات الصلة',
      landBorders: 'الحدود البرية',
      noLandBorders: 'لا توجد حدود برية (دولة أو جزيرة بحرية)',
      bordersCountUnit: 'حدود برية',
      fifaRanking: 'الترتيب العالمي لكرة القدم',
      fifaUnranked: 'غير مصنف في الفيفا',
      fifaPoints: 'نقطة',
      fifaWorldRankShort: 'الفيفا',
      continentsSpanned: 'القارات الممتدة',
      transcontinentalSection: 'الامتداد الجغرافي بين قارتين',
      nearbyCountries: 'الدول المجاورة برياً',
      nearbyNature: 'معالم طبيعية وبحرية قريبة',
      majorCitiesStates: 'المدن والمناطق الرئيسية',
      noBookmarks: 'لم تقم بحفظ أي دولة بعد. اضغط على أيقونة الحفظ داخل أي ملف دولة.',
    },
    map: {
      quickSearchPlaceholder: 'انتقل إلى دولة، جزيرة، مضيق، موقع أثري...',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
      resetView: 'إعادة ضبط الخريطة',
      myLocation: 'موقعي الحالي (GPS)',
      mapTheme: 'ألوان الخريطة والطبقات',
      mapLayersTitle: 'طبقات المعالم على الخريطة',
      customColorsTitle: 'تخصيص ألوان الخريطة يدوياً',
      oceanColor: 'لون المحيطات والبحار',
      landColor: 'لون اليابسة',
      borderColor: 'لون الحدود',
      selectedColor: 'لون التحديد',
      centerMap: 'توسيط الخريطة',
      cities: 'المدن',
      statesRegions: 'الولايات والمناطق',
      gpsAcquiring: 'جاري تحديد الموقع الجغرافي...',
      gpsUnsupported: 'المتصفح لا يدعم تحديد الموقع الجغرافي.',
      gpsDenied: 'تعذر الوصول للموقع. يرجى السماح بصلاحية الموقع.',
      gpsCentered: 'تم التوسيط عند',
      km: 'كم',
      allCountriesCount: 'دولة وجزيرة',
      layerStraits: 'المضائق',
      layerOceans: 'المحيطات',
      layerPassages: 'الممرات والقنوات',
      layerSeas: 'البحار',
      layerRivers: 'الأنهار',
      layerLakes: 'البحيرات',
      layerDeserts: 'الصحاري',
      layerForests: 'الغابات',
      layerHeritage: 'المواقع الأثرية',
      layerIslands: 'الجزر التابعة',
    },
    quiz: {
      title: 'الاختبارات الجغرافية',
      modes: {
        country_to_flag: 'الدولة ← العلم',
        flag_to_country: 'العلم ← الدولة',
        country_to_capital: 'الدولة ← العاصمة',
        area: 'المساحة',
        population: 'عدد السكان',
        calling_codes: 'رموز الاتصال',
      },
      best: 'الأفضل',
      played: 'مرات اللعب',
      notPlayed: 'لم يُلعب بعد',
      question: 'السؤال',
      score: 'النتيجة',
      streak: 'التتابع',
      promptCountryToFlag: 'اختر العلم المطابق لـ',
      promptFlagToCountry: 'لأي دولة يعود هذا العلم؟',
      promptFlagToIsland: 'لأي جزيرة يعود هذا العلم؟',
      promptCapital: 'ما هي عاصمة',
      promptArea: 'أي منهما أكبر في المساحة؟',
      promptPopulation: 'أي منهما أكبر في عدد السكان؟',
      promptCallingCode: 'ما هو رمز الاتصال الدولي لـ',
      comparison: 'مقارنة جغرافية',
      dialingPrefix: 'مفتاح الاتصال الدولي',
      correct: 'إجابة صحيحة',
      incorrect: 'إجابة غير صحيحة',
      nextQuestion: 'السؤال التالي',
      finishQuiz: 'إنهاء الاختبار',
      quizComplete: 'اكتمل الاختبار',
      accuracy: 'الدقة',
      bestStreak: 'أفضل تتابع',
      reviewMissed: 'مراجعة الإجابات الخاطئة',
      correctAnswer: 'الإجابة الصحيحة',
      playAgain: 'العب مجدداً',
      allQuizzes: 'جميع الاختبارات',
      settingsTitle: 'إعدادات الاختبار',
      questionsCount: 'عدد الأسئلة في الجولة',
      regionFilter: 'نطاق الاختبار (الدول أو الجزر)',
      world: 'كل الدول',
      countriesSection: 'أسئلة الدول',
      islandsSection: 'أسئلة الجزر',
      islands: 'الجزر',
      done: 'تم',
      statsTitle: 'إحصائيات الاختبارات',
      statsDesc: 'اختبر معلوماتك الجغرافية في قسم الدول أو قسم الجزر عبر الأعلام والعواصم والمساحات والسكان ورموز الاتصال.',
      close: 'إغلاق',
    },
    prefs: {
      title: 'المظهر والتفضيلات',
      uiThemeSection: 'مظهر وألوان الواجهة الرئيسية',
      uiTheme: 'سمة الواجهة',
      uiThemeDesc: 'تبديل نظام ألوان التطبيق بين المظهر النهاري والسمات الداكنة',
      uiAccent: 'اللون التفاعلي للواجهة',
      uiAccentDesc: 'تخصيص لون الأزرار والعناصر البارزة في التطبيق',
      generalSettings: 'الإعدادات العامة',
      fullScreen: 'وضع ملء الشاشة',
      fullScreenDesc: 'إخفاء شريط الحالة والتصفح بملء الشاشة',
      languageSettings: 'إعدادات اللغة',
      uiLanguage: 'لغة التطبيق',
      uiLanguageDesc: 'اختر لغة واجهة التطبيق الافتراضية',
      mapLanguage: 'لغة الخريطة',
      mapLanguageDesc: 'اختر اللغة المفضلة للمعالم على الخريطة',
      searchLanguage: 'لغة البحث',
      searchLanguageDesc: 'اختر اللغة المفضلة لقوائم البحث',
      wikiLanguage: 'لغة الموسوعة',
      wikiLanguageDesc: 'اختر اللغة المفضلة لعرض نصوص الموسوعة',
      mapSettings: 'إعدادات وألوان الخريطة',
      scaleBar: 'شريط مقياس الخريطة',
      scaleBarDesc: 'إظهار مقياس المسافة على الخريطة',
      mapTheme: 'مظهر الخريطة',
      mapThemeDesc: 'اختر نمط الخريطة أو خصص ألوانها يدوياً',
      customMapColors: 'تخصيص ألوان الخريطة',
      customMapColorsDesc: 'تغيير ألوان المحيط واليابسة والحدود والتحديد',
      fontSize: 'حجم الخط',
      fontSizeDesc: 'ضبط حجم أسماء الدول والمعالم على الخريطة',
      systemSettings: 'إعدادات النظام والبيانات',
      appInfo: 'معلومات الأطلس',
      appInfoDesc: 'عرض إحصائيات القاعدة المحلية وإدارة نتائج الاختبارات',
      locationSettings: 'إعدادات الموقع',
      locationSettingsDesc: 'إدارة صلاحيات الموقع الجغرافي (GPS)',
      resetStats: 'مسح سجل نتائج الاختبارات',
      resetDone: 'تم مسح سجل الاختبارات',
      enableGps: 'تفعيل تحديد الموقع (GPS)',
      enabled: 'مُفعّل',
      disabled: 'معطّل',
      openMapLocate: 'فتح الخريطة وتحديد موقعي',
      datasetLabel: 'بيانات الخريطة المتجهة',
      indexedEntries: 'السجلات المفهرسة',
      applicationLabel: 'التطبيق',
    },
    pwa: {
      installApp: 'تثبيت التطبيق',
      installIOS: 'تثبيت على آيفون',
      iosGuideTitle: 'تثبيت الأطلس على الشاشة الرئيسية',
      iosGuideStep1: 'اضغط على زر المشاركة (Share) في شريط سفاري.',
      iosGuideStep2: 'اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
      offlineBadge: 'جاهز محلياً',
      offlineBanner: 'جميع الخرائط والموسوعة تعمل محلياً بالكامل.',
      offlineReady: 'قاعدة بيانات الأطلس الشاملة مُفعّلة',
      title: 'بيانات الأطلس وتصدير البيانات',
      desc: 'جميع الخرائط المتجهة والأعلام و196 دولة و40 جزيرة والمعالم الطبيعية والأنهار والبحيرات والمواقع الأثرية وموسوعة الدول محفوظة محلياً.',
      vectorReady: 'خريطة العالم المتجهة (50m)',
      ready: 'مُخزنة محلياً',
      countriesCount: 'الدول',
      islandsCount: 'الجزر والأقاليم التابعة',
      featuresCount: 'المضائق والمحيطات والأنهار والطبيعة',
      heritageCount: 'المواقع الأثرية الموثقة',
      wikiCount: 'ملفات الموسوعة المحلية',
      exportJson: 'تصدير الموسوعة JSON',
      exported: 'تم التصدير',
      quickLang: 'تغيير سريع للغة',
    },
  },
  en: {
    appName: 'Civilizations Atlas',
    appSubtitle: 'World Geography, Nature & Heritage Atlas',
    mapTitle: 'Interactive World Map',
    menu: {
      home: 'Home',
      map: 'Interactive Map',
      search: 'Countries, Islands & Cities',
      features: 'Straits, Oceans, Rivers & Nature',
      heritage: 'Archaeology & History',
      quiz: 'Geography Quizzes',
      compass: 'Compass & Qibla',
      preferences: 'Theme & Preferences',
    },
    home: {
      heroTitle: 'World Geography & Ancient Civilizations Atlas',
      heroDesc:
        'Explore 196 countries, 40 dependent islands, complete country encyclopedia profiles, oceans, seas, rivers, lakes, straits, passages, deserts, forests, and archaeological heritage.',
      openMapCta: 'Explore World Map',
      quickThemeTitle: 'Customize Home Interface Theme',
      quickThemeDesc: 'Switch color themes or pick your custom UI accent color',
      sectionsTitle: 'Atlas Modules',
      sovereignCardDesc: '196 countries with complete encyclopedia, ancient history & sites',
      islandsCardDesc: '40 dependent islands & territories separated from countries',
      featuresCardDesc: 'All major straits, oceans, canals, seas, rivers, lakes, deserts & forests',
      heritageCardDesc: 'World archaeological sites, founders & ancient empires',
      quizCardDesc: 'Test flags, capitals, areas, populations & dialing codes',
      compassCardDesc: 'Live compass dial with North, Qibla bearing & target country azimuth',
      prefsCardDesc: 'Customize map colors, UI appearance, languages & app settings',
    },
    search: {
      title: 'Countries, Islands & Cities',
      countries: 'Countries',
      islands: 'Islands & Dependent Territories',
      states: 'States & Regions',
      cities: 'World Cities',
      all: 'All',
      placeholderMenu: 'Search countries, islands, states & cities...',
      placeholderCountries: 'Search 196 countries, capitals, languages, currencies, history...',
      placeholderIslands: 'Search 40 dependent islands & territories...',
      placeholderStates: 'Search states & provinces...',
      placeholderCities: 'Search world cities...',
      sortBy: 'Sort results by',
      sortName: 'Name',
      sortPopulation: 'Population',
      sortArea: 'Area',
      transcontinentalChip: 'Transcontinental Countries',
      transcontinentalShort: 'Transcontinental',
      capital: 'Capital',
      population: 'Population',
      area: 'Area',
      callingCode: 'Calling code',
      currency: 'Currency',
      coordinates: 'Coordinates',
      elevation: 'Elevation',
      status: 'Status',
      nationalCapital: 'National Capital',
      majorCity: 'Major City',
      dependentTerritory: 'Dependent Island / Territory',
      sovereignCountry: 'Country',
      belongsTo: 'Territory of',
      showOnMap: 'Show on Map',
      wikipedia: 'Full Encyclopedia',
      noResults: 'No matching results found.',
      countryLabel: 'Country',
      islandLabel: 'Island / Territory',
      cityLabel: 'City',
    },
    features: {
      title: 'Straits, Oceans, Rivers & Nature',
      searchPlaceholder: 'Search strait, ocean, passage, sea, river, lake, desert or forest...',
      all: 'All',
      strait: 'Straits',
      ocean: 'Oceans',
      passage: 'Passages & Canals',
      sea: 'Seas',
      river: 'Rivers',
      lake: 'Lakes',
      desert: 'Deserts',
      forest: 'Forests',
      region: 'Location / Span',
      metrics: 'Dimensions & Facts',
      showOnMap: 'Show on Map',
    },
    heritage: {
      title: 'Archaeological Sites & Country Heritage',
      sitesTab: 'World Archaeological Sites',
      countriesTab: 'Country Civilizations (196)',
      searchPlaceholder: 'Search site, country, founder or ancient empire...',
      archaeologicalSites: 'Archaeological Sites',
      foundedBy: 'Founded / Established By',
      ancientRulers: 'Ancient Rulers & Empires',
      era: 'Historical Era',
      showOnMap: 'Show on Map',
    },
    wiki: {
      title: 'World Country Encyclopedia',
      subtitle: 'Complete encyclopedia for all 236 world countries & islands',
      searchPlaceholder: 'Search countries, capitals, languages, currencies, history...',
      randomArticle: 'Random Country',
      bookmarksTab: 'Bookmarks',
      allArticlesTab: 'All (236)',
      saveBookmark: 'Save Favorite',
      savedBookmark: 'Saved',
      readOfflineWiki: 'Full Country Encyclopedia',
      tableOfContents: 'Contents',
      infoboxTitle: 'Encyclopedia Infobox',
      officialName: 'Official Name',
      government: 'Government',
      languages: 'Official Languages',
      currency: 'Currency',
      timezone: 'Time Zone',
      tld: 'Internet TLD',
      drivingSide: 'Driving Side',
      drivingRight: 'Right',
      drivingLeft: 'Left',
      independence: 'Established / Independence',
      climate: 'Climate',
      keyEconomy: 'Economic Sectors',
      sectionOverview: '1. Overview',
      sectionGeography: '2. Geography & Climate',
      sectionHistory: '3. History, Founders & Ancient Rulers',
      sectionDemographics: '4. Demographics & Languages',
      sectionEconomy: '5. Economy & Infrastructure',
      sectionCulture: '6. Culture & Archaeological Sites',
      sectionRelated: '7. Land Borders & Related Links',
      landBorders: 'Land Borders',
      noLandBorders: 'No land borders (Island / Maritime)',
      bordersCountUnit: 'land borders',
      fifaRanking: 'Football World Ranking',
      fifaUnranked: 'Unranked in FIFA',
      fifaPoints: 'pts',
      fifaWorldRankShort: 'FIFA',
      continentsSpanned: 'Continents Spanned',
      transcontinentalSection: 'Transcontinental Geographic Span',
      nearbyCountries: 'Bordering Countries',
      nearbyNature: 'Nearby Natural & Marine Features',
      majorCitiesStates: 'Major Cities & Regions',
      noBookmarks: 'No bookmarked articles yet. Tap the bookmark button inside any article.',
    },
    map: {
      quickSearchPlaceholder: 'Jump to country, strait, archaeological site...',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Reset world view',
      myLocation: 'Center on my GPS location',
      mapTheme: 'Map Colors & Layers',
      mapLayersTitle: 'Map Feature Layers',
      customColorsTitle: 'Custom Map Colors',
      oceanColor: 'Ocean & Water',
      landColor: 'Landmasses',
      borderColor: 'Borders',
      selectedColor: 'Selected Highlight',
      centerMap: 'Center Map',
      cities: 'Cities',
      statesRegions: 'States & Regions',
      gpsAcquiring: 'Acquiring GPS coordinates...',
      gpsUnsupported: 'Geolocation is not supported by this browser.',
      gpsDenied: 'Location permission unavailable.',
      gpsCentered: 'Centered at',
      km: 'km',
      allCountriesCount: 'countries & islands',
      layerStraits: 'Straits',
      layerOceans: 'Oceans',
      layerPassages: 'Passages & Canals',
      layerSeas: 'Seas',
      layerRivers: 'Rivers',
      layerLakes: 'Lakes',
      layerDeserts: 'Deserts',
      layerForests: 'Forests',
      layerHeritage: 'Archaeological Sites',
      layerIslands: 'Dependent Islands',
    },
    quiz: {
      title: 'Geography Quizzes',
      modes: {
        country_to_flag: 'Country → Flag',
        flag_to_country: 'Flag → Country',
        country_to_capital: 'Country → Capital',
        area: 'Area',
        population: 'Population',
        calling_codes: 'Calling codes',
      },
      best: 'Best',
      played: 'played',
      notPlayed: 'Not played',
      question: 'Question',
      score: 'Score',
      streak: 'Streak',
      promptCountryToFlag: 'Select the matching flag for',
      promptFlagToCountry: 'Which country does this flag belong to?',
      promptFlagToIsland: 'Which island does this flag belong to?',
      promptCapital: 'What is the capital city of',
      promptArea: 'Which one has a larger land area?',
      promptPopulation: 'Which one has a larger population?',
      promptCallingCode: 'Calling code of',
      comparison: 'Comparison',
      dialingPrefix: 'International dialing prefix',
      correct: 'Correct',
      incorrect: 'Incorrect',
      nextQuestion: 'Next Question',
      finishQuiz: 'Finish Quiz',
      quizComplete: 'Quiz Complete',
      accuracy: 'Accuracy',
      bestStreak: 'Best Streak',
      reviewMissed: 'Review missed questions',
      correctAnswer: 'Correct answer',
      playAgain: 'Play Again',
      allQuizzes: 'All Quizzes',
      settingsTitle: 'Quiz Settings',
      questionsCount: 'Questions per round',
      regionFilter: 'Quiz scope (Countries or Islands)',
      world: 'All Countries',
      countriesSection: 'Countries Quizzes',
      islandsSection: 'Islands Quizzes',
      islands: 'Islands',
      done: 'Done',
      statsTitle: 'Quiz Statistics',
      statsDesc: 'Test your geography separately across 196 countries and 40 islands.',
      close: 'Close',
    },
    prefs: {
      title: 'Appearance & Preferences',
      uiThemeSection: 'Home & Interface Appearance',
      uiTheme: 'Interface Theme',
      uiThemeDesc: 'Switch between dark atmospheric themes and daylight mode',
      uiAccent: 'Interface Accent Color',
      uiAccentDesc: 'Customize primary buttons, highlights, and active indicators',
      generalSettings: 'General settings',
      fullScreen: 'Full screen mode',
      fullScreenDesc: 'Hide the browser frame when supported',
      languageSettings: 'Language settings',
      uiLanguage: 'App language',
      uiLanguageDesc: 'Select the interface language',
      mapLanguage: 'Map language',
      mapLanguageDesc: 'Select your preferred language for features on the map',
      searchLanguage: 'Search language',
      searchLanguageDesc: 'Select your preferred language for the search dialogs',
      wikiLanguage: 'Encyclopedia language',
      wikiLanguageDesc: 'Select your preferred language for encyclopedia content',
      mapSettings: 'Map Appearance & Colors',
      scaleBar: 'Map scale bar',
      scaleBarDesc: 'Show the scale of the map',
      mapTheme: 'Map theme',
      mapThemeDesc: 'Choose a preset or customize map colors manually',
      customMapColors: 'Custom map palette',
      customMapColorsDesc: 'Pick custom ocean, land, border, and highlight colors',
      fontSize: 'Font size',
      fontSizeDesc: 'Adjust the size of fonts on the map',
      systemSettings: 'System & Atlas Data',
      appInfo: 'Atlas Info',
      appInfoDesc: 'View local database metrics and reset quiz stats',
      locationSettings: 'Location settings',
      locationSettingsDesc: 'Manage GPS location preferences',
      resetStats: 'Reset Quiz High Scores',
      resetDone: 'Quiz history cleared',
      enableGps: 'Enable GPS centering',
      enabled: 'Enabled',
      disabled: 'Disabled',
      openMapLocate: 'Open Map & Locate',
      datasetLabel: 'Vector dataset',
      indexedEntries: 'Indexed entries',
      applicationLabel: 'Application',
    },
    pwa: {
      installApp: 'Install App',
      installIOS: 'Install on iPhone',
      iosGuideTitle: 'Install Civilizations Atlas',
      iosGuideStep1: 'Tap the Share button in the Safari toolbar.',
      iosGuideStep2: 'Scroll down and tap "Add to Home Screen".',
      offlineBadge: 'Ready Locally',
      offlineBanner: 'All vector maps & encyclopedia data work locally.',
      offlineReady: 'Complete Local Atlas Database Active',
      title: 'Atlas Data & JSON Export',
      desc: 'All 50m vector maps, flags, 196 countries, 40 islands, natural features, rivers, lakes, archaeological heritage, and country encyclopedia profiles are bundled locally.',
      vectorReady: 'World Vector Map (50m)',
      ready: 'Cached Locally',
      countriesCount: 'Countries',
      islandsCount: 'Islands & Territories',
      featuresCount: 'Straits, Oceans, Rivers & Nature',
      heritageCount: 'Archaeological Sites',
      wikiCount: 'Local Encyclopedia Profiles',
      exportJson: 'Export Atlas JSON',
      exported: 'Exported JSON',
      quickLang: 'Quick Language',
    },
  },
};
