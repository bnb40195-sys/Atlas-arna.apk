import { CountryRecord } from '../types/atlas';

export interface CountryTourismEntry {
  ar: string[];
  en: string[];
}

/**
 * Iconic tourist attractions and natural/cultural landmarks for all 196 sovereign countries.
 */
export const COUNTRY_TOURISM_DATA: Record<string, CountryTourismEntry> = {
  // === Arab World & Middle East (23) ===
  ps: {
    ar: ['البلدة القديمة في القدس', 'كنيسة المهد في بيت لحم', 'الحرم الإبراهيمي في الخليل', 'أريحا وتل السلطان', 'جبال نابلس والسبسطية'],
    en: ['Old City of Jerusalem', 'Church of the Nativity (Bethlehem)', 'Ibrahimi Mosque (Hebron)', 'Jericho & Tell es-Sultan', 'Sebastia & Nablus Old Town'],
  },
  sa: {
    ar: ['العلا ومدائن صالح', 'الدرعية التاريخية', 'جبل اللوز وتبوك', 'كورنيش جدة والبلد', 'شاطئ أملج والبحر الأحمر', 'بوليفارد وورلد الرياض'],
    en: ['AlUla & Hegra', 'Historic Diriyah (At-Turaif)', 'Jabal Al-Lawz (Tabuk)', 'Al-Balad Historic Jeddah', 'Umluj Red Sea Islands', 'Riyadh Boulevard World'],
  },
  ae: {
    ar: ['برج خليفة ودبي مول', 'جامع الشيخ زايد الكبير', 'متحف اللوفر أبوظبي', 'نخلة جميرا', 'جبل جيس في رأس الخيمة'],
    en: ['Burj Khalifa & Downtown Dubai', 'Sheikh Zayed Grand Mosque', 'Louvre Abu Dhabi', 'Palm Jumeirah', 'Jebel Jais (Ras Al Khaimah)'],
  },
  eg: {
    ar: ['أهرامات الجيزة وأبو الهول', 'معبد الكرنك ووادي الملوك بالأقصر', 'منتجعات شرم الشيخ والغردقة', 'مكتبة الإسكندرية وقلعة قايتباي', 'واحة سيوة ومعبد أبو سمبل'],
    en: ['Pyramids of Giza & Sphinx', 'Karnak & Valley of the Kings (Luxor)', 'Sharm El-Sheikh & Hurghada', 'Bibliotheca Alexandrina & Qaitbay', 'Siwa Oasis & Abu Simbel'],
  },
  jo: {
    ar: ['البتراء المدينة الوردية', 'وادي رم (وادي القمر)', 'البحر الميت', 'مدينة جرش الرومانية', 'محمية ضانا والبحر الأحمر بالعقبة'],
    en: ['Petra Rose City', 'Wadi Rum Desert', 'The Dead Sea', 'Jerash Roman Ruins', 'Dana Biosphere & Aqaba'],
  },
  kw: {
    ar: ['أبراج الكويت', 'سوق المباركية التراثي', 'مركز الشيخ جابر الأحمد الثقافي', 'جزيرة فيلكا', 'محمية صباح الأحمد'],
    en: ['Kuwait Towers', 'Souq Al-Mubarakiya', 'Sheikh Jaber Al-Ahmad Cultural Centre', 'Failaka Island', 'Sabah Al-Ahmad Reserve'],
  },
  qa: {
    ar: ['سوق واقف بالدوحة', 'متحف الفن الإسلامي', 'كتارا الحي الثقافي', 'جزيرة اللؤلؤة', 'خور العديد (البحر الداخلي)'],
    en: ['Souq Waqif (Doha)', 'Museum of Islamic Art', 'Katara Cultural Village', 'The Pearl-Qatar', 'Khor Al Adaid Inland Sea'],
  },
  bh: {
    ar: ['قلعة البحرين الأثرية', 'سوق المنامة وباب البحرين', 'حلبة البحرين الدولية', 'شجرة الحياة', 'جزر حوار'],
    en: ['Qal’at al-Bahrain Fort', 'Manama Souq & Bab Al Bahrain', 'Bahrain International Circuit', 'Tree of Life', 'Hawar Islands'],
  },
  om: {
    ar: ['وادي شاب ووادي بني خالد', 'الجبل الأخضر وجبل شمس', 'قلعة نزوى وسوقها', 'شواطئ صلالة وظفار في الخريف', 'رمال وهيبة وجامع السلطان قابوس'],
    en: ['Wadi Shab & Wadi Bani Khalid', 'Jebel Akhdar & Jebel Shams', 'Nizwa Fort & Souq', 'Salalah Khareef & Beaches', 'Wahiba Sands & Sultan Qaboos Mosque'],
  },
  ye: {
    ar: ['صنعاء القديمة ودار الحجر', 'جزيرة سقطرى ودم الأخوين', 'مدينة شبام حضرموت', 'ميناء عدن وصهاريج الطويلة', 'مأرب وسدها التاريخي'],
    en: ['Old City of Sana’a & Dar al-Hajar', 'Socotra Island & Dragon Blood Trees', 'Shibam Hadhramaut', 'Aden Crater & Cisterns', 'Historic Marib'],
  },
  iq: {
    ar: ['بابل الأثرية وزقورة أور', 'مدينة سامراء والملوية', 'قلعة أربيل وشلالات كردستان', 'الأهوار في جنوب العراق', 'شارع المتنبي ببغداد'],
    en: ['Babylon & Ziggurat of Ur', 'Samarra Spiral Minaret', 'Erbil Citadel & Kurdistan Waterfalls', 'Mesopotamian Marshes', 'Al-Mutanabbi Street (Baghdad)'],
  },
  sy: {
    ar: ['دمشق القديمة والجامع الأموي', 'قلعة حلب وأسواقها', 'تدمر الأثرية', 'قلعة الحصن', 'الساحل السوري في اللاذقية وطرطوس'],
    en: ['Old Damascus & Umayyad Mosque', 'Citadel of Aleppo', 'Palmyra Ruins', 'Krak des Chevaliers', 'Latakia & Tartus Coast'],
  },
  lb: {
    ar: ['مغارة جعيتا', 'آثار بعلبك الرومانية', 'غابة أرز الرب وبشري', 'مدينة جبيل الفينيقية', 'صخرة الروشة في بيروت'],
    en: ['Jeita Grotto', 'Baalbek Roman Temples', 'Cedars of God (Bsharri)', 'Byblos Old Port', 'Pigeon Rocks (Raouche, Beirut)'],
  },
  ma: {
    ar: ['ساحة جامع الفنا بمراكش', 'المدينة الزرقاء شفشاون', 'فاس البالي وجامعة القرويين', 'كثبان مرزوكة بالصحراء', 'شواطئ الصويرة وآيت بن حدو'],
    en: ['Jemaa el-Fnaa (Marrakesh)', 'Chefchaouen Blue Pearl', 'Fes el-Bali & Al Quaraouiyine', 'Merzouga Sahara Dunes', 'Essaouira & Ait Benhaddou'],
  },
  dz: {
    ar: ['القصبة العتيقة بالجزائر', 'جبال الهقار والطاسيلي ناجر', 'تيمقاد الأثرية وجميلة', 'قسنطينة مدينة الجسور المعلقة', 'ساحل بجاية ووهران'],
    en: ['Casbah of Algiers', 'Tassili n’Ajjer & Hoggar Mountains', 'Timgad & Djémila Ruins', 'Constantine Suspended Bridges', 'Béjaïa & Oran Coast'],
  },
  tn: {
    ar: ['سيدي بوسعيد وقرطاج', 'الجم ومسرحها الروماني', 'مدينة القيروان وجامعها', 'جزيرة جربة وشواطئ الحمامات', 'الصحراء التونسية وتوزر'],
    en: ['Sidi Bou Said & Carthage', 'El Djem Amphitheatre', 'Kairouan Great Mosque', 'Djerba & Hammamet Beaches', 'Tozeur Oasis & Sahara'],
  },
  ly: {
    ar: ['مدينة لبدة الكبرى الأثرية', 'واحة غدامس القديمة', 'جبال أكاكوس وبحيرات أوباري', 'صبراتة وشحات (قورينا)', 'المدينة القديمة بطرابلس'],
    en: ['Leptis Magna Ruins', 'Old Town of Ghadames', 'Acacus Mountains & Ubari Lakes', 'Sabratha & Cyrene', 'Tripoli Old Medina'],
  },
  sd: {
    ar: ['أهرامات البجراوية (مروي)', 'جبل البركل وكريمة', 'مقرن النيلين في الخرطوم', 'محمية الدندر وجزيرة سواكن', 'جبال التاكا في كسلا'],
    en: ['Meroë Pyramids (Bajrawiya)', 'Jebel Barkal', 'Nile Confluence (Khartoum)', 'Suakin Island & Dinder Park', 'Taka Mountains (Kassala)'],
  },
  mr: {
    ar: ['مدينة شنقيط التاريخية', 'عين الصحراء (قلب الريشات)', 'حوض أرغين للطيور البحرية', 'أطار وواحات آدرار', 'نواكشوط وشاطئ الصيادين'],
    en: ['Historic Chinguetti', 'Richat Structure (Eye of Sahara)', 'Banc d’Arguin National Park', 'Atar & Adrar Oases', 'Nouakchott Coastal Market'],
  },
  eh: {
    ar: ['خليج الداخلة والسباحة الشراعية', 'شاطئ فم الواد بالعيون', 'كثبان الصحراء الأطلسية', 'الكويرة وشواطئ الجنوب', 'المسارات الصحراوية والواحات'],
    en: ['Dakhla Lagoon & Kitesurfing', 'Foum El Oued Beach', 'Atlantic Sahara Dunes', 'Lagouira Coastline', 'Desert Caravan Routes'],
  },
  so: {
    ar: ['كهوف لاس غيل الصخرية', 'شاطئ ليدو في مقديشو', 'شلالات لماديا وجبال جوليس', 'ميناء بربرة التاريخي', 'جزيرة كيسمايو'],
    en: ['Laas Geel Cave Art', 'Lido Beach (Mogadishu)', 'Lamadaya Waterfalls & Golis Mtns', 'Berbera Historic Port', 'Kismayo Coastal Islands'],
  },
  dj: {
    ar: ['بحيرة عسل المالحة', 'بحيرة آبي وأعمدتها الكلسية', 'غابة داي الوطنية', 'خليج تاجورة والغوص مع قرش الحوت', 'جزر موشا وماسكالي'],
    en: ['Lake Assal Crater', 'Lake Abbe Limestone Chimneys', 'Day Forest National Park', 'Gulf of Tadjoura Whale Sharks', 'Moucha & Maskali Islands'],
  },
  km: {
    ar: ['بركان القرطالة في القمر الكبرى', 'شلالات موهيلي والحديقة البحرية', 'ساحل شوموني وبحيرة دزياني', 'أسواق موروني العتيقة', 'جزيرة أنجوان الخضراء'],
    en: ['Mount Karthala Volcano', 'Mohéli Marine Park', 'Chomoni Beach & Lake Dziani', 'Moroni Old Medina', 'Anjouan Lush Highlands'],
  },

  // === Asia (35) ===
  af: {
    ar: ['بحيرات بند أمير الوطنية', 'وادي باميان', 'المسجد الأزرق في مزار شريف', 'قلعة هرات ومآذن جام', 'ممر واخان الجبلي'],
    en: ['Band-e Amir National Park', 'Bamiyan Valley', 'Blue Mosque (Mazar-i-Sharif)', 'Herat Citadel & Minaret of Jam', 'Wakhan Corridor'],
  },
  am: {
    ar: ['بحيرة سيفان', 'دير غيغارد ومعبد غارني', 'ساحة الجمهورية في يريفان', 'جبل أراغاتس ودير تاتيف', 'حديقة ديليجان الوطنية'],
    en: ['Lake Sevan', 'Geghard Monastery & Garni Temple', 'Republic Square (Yerevan)', 'Tatev Wings & Monastery', 'Dilijan National Park'],
  },
  az: {
    ar: ['المدينة القديمة في باكو وبرج العذراء', 'أبراج اللهب ومركز حيدر علييف', 'غوبوستان وفوهاتها البركانية الطينية', 'جبال قوبا وقيناليق', 'قصر خان شاكي'],
    en: ['Baku Old City & Maiden Tower', 'Flame Towers & Heydar Aliyev Center', 'Gobustan Rock Art & Mud Volcanoes', 'Khinalug & Quba Mountains', 'Sheki Khan’s Palace'],
  },
  bd: {
    ar: ['غابات سونداربانس للمانغروف', 'شاطئ كوكس بازار الأطول عالمياً', 'تلال سيلهيت وحدائق الشاي', 'قصر إحسان منزل في دكا', 'جزيرة سانت مارتن'],
    en: ['Sundarbans Mangrove Forest', 'Cox’s Bazar Sea Beach', 'Sylhet Tea Gardens', 'Ahsan Manzil (Dhaka)', 'Saint Martin’s Island'],
  },
  bt: {
    ar: ['دير عش النمر (تاكتسانغ)', 'حصن بوناخا دزونغ', 'ممر دوتشولا المطل على الهيمالايا', 'وادي فوبجيكا', 'تيمفو وبوذا دوردينما'],
    en: ['Tiger’s Nest (Paro Taktsang)', 'Punakha Dzong', 'Dochula Pass Himalayas', 'Phobjikha Valley', 'Thimphu Buddha Dordenma'],
  },
  bn: {
    ar: ['قرية كامبونغ آير المائية', 'مسجد السلطان عمر علي سيف الدين', 'حديقة أولو تيمبورونغ المطيرة', 'قصر نور الإيمان', 'مسجد جامع عصر حسن البلقية'],
    en: ['Kampong Ayer Water Village', 'Sultan Omar Ali Saifuddien Mosque', 'Ulu Temburong National Park', 'Istana Nurul Iman', 'Jame’ Asr Hassanil Bolkiah Mosque'],
  },
  kh: {
    ar: ['مجمع أنغكور وات في سييم ريب', 'القصر الملكي في بنوم بنه', 'جزيرة كوه رونغ', 'بحيرة تونلي ساب والقرى العائمة', 'معبد برياه فيهير'],
    en: ['Angkor Wat Archaeological Park', 'Royal Palace (Phnom Penh)', 'Koh Rong Islands', 'Tonlé Sap Floating Villages', 'Preah Vihear Temple'],
  },
  cn: {
    ar: ['سور الصين العظيم', 'المدينة المحرمة ببكين', 'جيش التيراكوتا في شيان', 'حديقة تشانغجياجيه وجبال قويلين', 'واجهة البوند في شنغهاي'],
    en: ['Great Wall of China', 'Forbidden City (Beijing)', 'Terracotta Army (Xi’an)', 'Zhangjiajie & Guilin Karst', 'The Bund (Shanghai)'],
  },
  cy: {
    ar: ['مقابر الملوك والحديقة الأثرية ببافوس', 'شواطئ أيا نابا وكيب غريكو', 'جبال ترودوس', 'قلعة ليماسول والميناء القديم', 'صخرة أفروديت'],
    en: ['Tombs of the Kings (Paphos)', 'Nissi Beach & Cape Greco', 'Troodos Mountains', 'Limassol Castle & Marina', 'Aphrodite’s Rock'],
  },
  ge: {
    ar: ['تبليسي القديمة وقلعة ناريكالا', 'جبال كازبيغي وكنيسة جيرغيتي', 'إقليم سفانيتي وأبراج مستيا', 'مدينة الكهوف أوبليستسيخي', 'شواطئ باتومي على البحر الأسود'],
    en: ['Old Tbilisi & Narikala Fortress', 'Kazbegi & Gergeti Trinity Church', 'Svaneti & Mestia Towers', 'Uplistsikhe Cave Town', 'Batumi Black Sea Boulevard'],
  },
  in: {
    ar: ['تاج محل في أغرا', 'قصور جايبور والحصن الأحمر', 'قنوات كيرالا وشواطئ غوا', 'فاراناسي وضفاف الغانج', 'وادي لاداخ وجبال الهيمالايا'],
    en: ['Taj Mahal (Agra)', 'Jaipur Palaces & Amber Fort', 'Kerala Backwaters & Goa', 'Varanasi & Ganges Ghats', 'Leh-Ladakh Himalayas'],
  },
  id: {
    ar: ['جزيرة بالي وشواطئها ومعابدها', 'معبد بوروبودور وبرامبانان في جاوة', 'جزيرة كومودو وتنانينها', 'جزر راجا أمبات للغوص', 'جبل برومو البركاني'],
    en: ['Bali Beaches & Ubud Terraces', 'Borobudur & Prambanan Temples', 'Komodo National Park', 'Raja Ampat Islands', 'Mount Bromo Volcano'],
  },
  ir: {
    ar: ['ساحة نقش جهان في أصفهان', 'آثار برسبوليس في شيراز', 'المدينة الصحراوية التاريخية في يزد', 'مسجد نصير الملك (المسجد الوردي)', 'قصر غلستان في طهران'],
    en: ['Naqsh-e Jahan Square (Isfahan)', 'Persepolis Ruins (Shiraz)', 'Historic City of Yazd', 'Nasir al-Mulk Mosque', 'Golestan Palace (Tehran)'],
  },
  jp: {
    ar: ['جبل فوجي وبحيراته الخمس', 'معابد كيوتو وغابة الخيزران بأراشيياما', 'أحياء طوكيو (شيبويا وأساكوسا)', 'قلعة هيميجي والحديقة التذكارية بهيروشيما', 'جزيرة مياجيما وبوابة التوري'],
    en: ['Mount Fuji & Hakone', 'Kyoto Shrines & Arashiyama Bamboo', 'Tokyo Shibuya & Asakusa', 'Himeji Castle & Hiroshima', 'Miyajima Floating Torii Gate'],
  },
  kz: {
    ar: ['بحيرة كايندي وأخدود شارين', 'برج بايتيريك وخان شاطر في أستانا', 'منتجع شيمبولاك الجبلي بألماتي', 'بحيرة بالخاش', 'ضريح خوجة أحمد يسوي في تركستان'],
    en: ['Kaindy Lake & Charyn Canyon', 'Baiterek Tower (Astana)', 'Shymbulak Alpine Resort (Almaty)', 'Lake Balkhash', 'Mausoleum of Khoja Ahmed Yasawi'],
  },
  kg: {
    ar: ['بحيرة إيسيك كول', 'وادي ألا أرتشا الجبلي', 'بحيرة سونغ كول والمراعي', 'برج بورانا الأثري', 'طريق بامير وجبال تيان شان'],
    en: ['Lake Issyk-Kul', 'Ala-Archa National Park', 'Song-Kul Alpine Lake', 'Burana Tower', 'Tian Shan Mountain Passes'],
  },
  la: {
    ar: ['شلالات كوانغ سي في لوانغ برابانغ', 'أخدود فانغ فينغ الكارستي', 'سهل الجرار الأثري', 'معبد فات لوانغ في فيينتيان', 'جزر الأربعة آلاف (سي فان دون)'],
    en: ['Kuang Si Falls (Luang Prabang)', 'Vang Vieng Karst Lagoons', 'Plain of Jars', 'Pha That Luang (Vientiane)', 'Si Phan Don (4000 Islands)'],
  },
  my: {
    ar: ['برجا بتروناس التوأم بكوالالمبور', 'جورج تاون التراثية في بينانغ', 'جزر لنكاوي والجسر المعلق', 'مرتفعات كاميرون للشاي', 'جبل كينابالو في صباح'],
    en: ['Petronas Twin Towers', 'George Town (Penang)', 'Langkawi Sky Bridge', 'Cameron Highlands', 'Mount Kinabalu (Sabah)'],
  },
  mv: {
    ar: ['جزر المالديف والشعاب المرجانية بأري أتول', 'جزيرة مافوشي وفادهو المضيئة', 'العاصمة ماليه ومسجد الجمعة الكبير', 'جزيرة با أتول المحمية', 'المنتجعات العائمة فوق المياه'],
    en: ['Ari Atoll Coral Reefs', 'Vaadhoo Sea of Stars & Maafushi', 'Malé & Hukuru Miskiy Mosque', 'Baa Atoll UNESCO Biosphere', 'Overwater Lagoon Resorts'],
  },
  mn: {
    ar: ['صحراء غوبي وكثبان خونغورين إلس', 'وادي أورخون والمنتزهات الوطنية', 'مجمع تمثال جنكيز خان الفروسي', 'بحيرة خوفسغول', 'دير إردين زو في قراقورم'],
    en: ['Gobi Desert & Flaming Cliffs', 'Orkhon Valley', 'Genghis Khan Equestrian Statue', 'Khövsgöl Nuur Lake', 'Erdene Zuu Monastery'],
  },
  mm: {
    ar: ['سهل باغان ومعابده الآلاف', 'معبد شويداغون في يانغون', 'بحيرة إينلي وصيادوها', 'جسر أو بين الخشبي في ماندالاي', 'شاطئ نغابالي'],
    en: ['Bagan Temple Plain', 'Shwedagon Pagoda (Yangon)', 'Inle Lake Floating Gardens', 'U Bein Bridge (Mandalay)', 'Ngapali Beach'],
  },
  np: {
    ar: ['منتزه ساغارماثا وقمة إيفرست', 'مدينة بوخارا وبحيرة فيوا', 'وادي كاتماندو وساحات دوربار', 'حديقة شيتوان الوطنية', 'مدينة لومبيني الأثرية'],
    en: ['Everest & Sagarmatha National Park', 'Pokhara & Phewa Lake', 'Kathmandu Durbar Squares', 'Chitwan National Park', 'Lumbini Heritage Site'],
  },
  kp: {
    ar: ['برج جوتشي وساحة بيونغ يانغ', 'جبال كومغانغ وميوهيانغ', 'جبل بايكتو البركاني وبحيرته', 'المنطقة التاريخية في كايسونغ', 'وادي مانبوك للشلالات'],
    en: ['Juche Tower & Pyongyang', 'Mount Kumgang & Myohyang', 'Mount Paektu Crater Lake', 'Kaesong Historic Monuments', 'Ulim Waterfall'],
  },
  pk: {
    ar: ['وادي هونزا وجبال قراقورم', 'مسجد شاه فيصل في إسلام آباد', 'قلعة لاهور ومسجد بادشاهي', 'بحيرات سيف الملوك وسكاردو', 'موهينجو دارو وحضارة السند'],
    en: ['Hunza Valley & Karakoram', 'Faisal Mosque (Islamabad)', 'Lahore Fort & Badshahi Mosque', 'Skardu & Lake Saiful Muluk', 'Mohenjo-daro Ruins'],
  },
  ph: {
    ar: ['لاجون النيدو وبورتو برنسيسا في بالاوان', 'شواطئ بوراكاي البيضاء', 'تلال الشوكولاتة في بوهول', 'مدرجات الأرز في باناوي', 'جزيرة سيارغاو لركوب الأمواج'],
    en: ['El Nido & Coron (Palawan)', 'Boracay White Beach', 'Chocolate Hills (Bohol)', 'Banaue Rice Terraces', 'Siargao Surfing Lagoons'],
  },
  sg: {
    ar: ['حدائق الخليج والمبنى الشاهق مارينا باي ساندز', 'جزيرة سنتوسا الترفيهية', 'حديقة سنغافورة النباتية', 'حي تشاينا تاون والحي العربي (كامبونغ غلام)', 'سفاري سنغافورة الليلية'],
    en: ['Gardens by the Bay & Marina Bay Sands', 'Sentosa Island', 'Singapore Botanic Gardens', 'Kampong Glam & Chinatown', 'Singapore Night Safari'],
  },
  kr: {
    ar: ['قصر غيونغبوكغونغ وقرية بوكتشون بسول', 'جزيرة جيجو البركانية', 'شاطئ هايونداي وقرية غامتشون في بوسان', 'منتزه سوراكسان الوطني', 'مدينة غيونغجو التاريخية'],
    en: ['Gyeongbokgung Palace & Bukchon (Seoul)', 'Jeju Volcanic Island', 'Busan Haeundae & Gamcheon', 'Seoraksan National Park', 'Gyeongju Historic Areas'],
  },
  lk: {
    ar: ['صخرة الأسد في سيغيريا', 'مدينة كاندي ومعبدها الأثري', 'حديقة يالا الوطنية للفيلة والنمور', 'مرتفعات إيلا وقطار نوارا إليا للشاي', 'قلعة غالي الساحلية'],
    en: ['Sigiriya Lion Rock', 'Kandy Historic Sanctuary', 'Yala National Park', 'Ella Highlands & Tea Country', 'Galle Dutch Fort'],
  },
  tj: {
    ar: ['بحيرات إسكندركول وجبال فان', 'طريق بامير الجبلي (M41)', 'منتزه رودكي في دوشنبه', 'وادي واخان', 'أطلال سارازم القديمة'],
    en: ['Iskanderkul & Fann Mountains', 'Pamir Highway', 'Rudaki Park (Dushanbe)', 'Tajik Wakhan Valley', 'Proto-urban Sarazm Ruins'],
  },
  th: {
    ar: ['القصر الكبير في بانكوك', 'جزر فوكيت وكرابي وخليج فاي فاي', 'تشيانغ ماي ومعابد الشمال', 'مدينة أيوثايا التاريخية', 'شواطئ كوه ساموي'],
    en: ['Grand Palace (Bangkok)', 'Phuket, Krabi & Phi Phi Islands', 'Chiang Mai Highlands', 'Ayutthaya Historical Park', 'Koh Samui Beaches'],
  },
  tl: {
    ar: ['جزيرة أتاورو للغوص والشعاب', 'تمثال كريستو ري وشواطئ ديلي', 'جزيرة جاكو البكر', 'جبل راميلاو', 'حديقة نينو كونيس سانتانا'],
    en: ['Atauro Island Coral Reefs', 'Cristo Rei & Dili Coast', 'Jaco Island', 'Mount Ramelau', 'Nino Konis Santana Park'],
  },
  tr: {
    ar: ['إسطنبول التاريخية (آيا صوفيا والسلطان أحمد)', 'مناطيد كابادوكيا والمدن الصخرية', 'مدرجات باموكالي البيضاء', 'شواطئ أنطاليا وفتحية', 'أفسس الأثرية وطرابزون في الشمال'],
    en: ['Historic Istanbul (Hagia Sophia & Topkapi)', 'Cappadocia Hot Air Balloons', 'Pamukkale Travertines', 'Antalya & Turquoise Coast', 'Ephesus & Trabzon Sumela'],
  },
  tm: {
    ar: ['فوهة الغاز المشتعلة في دارفازا (باب جهنم)', 'عشق آباد الرخامية البيضاء', 'أطلال مرو التاريخية', 'بحيرات ينجيكالا الصخرية الملونة', 'بحيرة كوو آتا الجوفية'],
    en: ['Darvaza Gas Crater', 'Ashgabat White Marble Boulevard', 'Ancient Merv UNESCO Site', 'Yangykala Canyon', 'Kow Ata Underground Lake'],
  },
  uz: {
    ar: ['ساحة ريجستان في سمرقند', 'المدينة القديمة إيتشان قلعة في خيوة', 'بخارى التاريخية ومنارة كاليان', 'شارع وتروبيك طشقند', 'السياحة الجبلية في شيمغان'],
    en: ['Registan Square (Samarkand)', 'Itchan Kala (Khiva)', 'Historic Bukhara & Po-i-Kalyan', 'Tashkent Chorsu & Metro', 'Chimgan Mountains'],
  },
  vn: {
    ar: ['خليج هالونغ وجزره الكلسية', 'مدينة هوي آن القديمة بالمصابيح', 'كهف سون دونغ وفونغ نها', 'دلتا نهر ميكونغ ومدينة هو تشي منه', 'مدرجات سابا الجبلية'],
    en: ['Ha Long Bay', 'Hoi An Ancient Town', 'Phong Nha-Ke Bang Caves', 'Mekong Delta & Ho Chi Minh City', 'Sapa Rice Terraces'],
  },

  // === Europe (45) ===
  al: {
    ar: ['الريفييرا الألبانية وشواطئ كساميل', 'مدينة جيروكاسترا وبيرات الحجرية', 'جبال الألب الألبانية ووادي ثيث', 'أطلال بوترينت', 'ساحة إسكندر بك في تيرانا'],
    en: ['Albanian Riviera & Ksamil', 'Berat & Gjirokastër Old Towns', 'Theth & Albanian Alps', 'Butrint National Park', 'Skanderbeg Square (Tirana)'],
  },
  ad: {
    ar: ['منتجعات التزلج في غراندفاليرا', 'منتجع كالديا الحراري', 'وادي مادريو-بيرافيتا-كلارور', 'أسواق أندورا لا فيلا المعفاة', 'مسارات جبال البرانس'],
    en: ['Grandvalira Ski Resorts', 'Caldea Thermal Spa', 'Madriu-Perafita-Claror Valley', 'Andorra la Vella Old Quarter', 'Pyrenees Alpine Trails'],
  },
  at: {
    ar: ['قصر شونبرون وأوبرا فيينا', 'مدينة سالزبورغ وموطن موزارت', 'قرية هالشتات على البحيرة', 'جبال الألب في إنسبروك وتيرول', 'وادي فاخاو'],
    en: ['Schönbrunn Palace (Vienna)', 'Salzburg Old Town', 'Hallstatt Alpine Village', 'Innsbruck & Tyrolean Alps', 'Wachau Valley'],
  },
  by: {
    ar: ['قلعة مير وقصر نيسفيزه', 'غابة بيالوفيزا الوطنية', 'شارع الاستقلال في مينسك', 'قلعة بريست التذكارية', 'بحيرات براسلاف'],
    en: ['Mir Castle & Nesvizh Palace', 'Belovezhskaya Pushcha Forest', 'Independence Square (Minsk)', 'Brest Hero-Fortress', 'Braslav Lakes'],
  },
  be: {
    ar: ['الساحة الكبرى (غراند بلاس) في بروكسل', 'قنوات مدينة بروج الساحرة', 'مدينة غينت وقلعة الكونتات', 'كاتدرائية ومحطة أنتويرب', 'وادي نهر الميز وأردين'],
    en: ['Grand Place (Brussels)', 'Bruges Canals & Belfry', 'Ghent Gravensteen Castle', 'Antwerp Historic Center', 'Dinant & Ardennes Valley'],
  },
  ba: {
    ar: ['الجسر القديم في موستار', 'شارع باشتشارشيا في سراييفو', 'شلالات كرافيتسا ونهر أونا', 'جبل ياهورينا وبييلاشنيتسا', 'تكيا بلاغاي على نهر بونا'],
    en: ['Stari Most (Mostar Old Bridge)', 'Baščaršija (Sarajevo)', 'Kravica Waterfalls & Una Park', 'Blagaj Tekke & Buna Spring', 'Jahorina Mountain'],
  },
  bg: {
    ar: ['دير ريلا الجبلي', 'بحيرات ريلا السبع', 'المدينة القديمة في بلوفديف', 'منتجعات فارنا ونيسيبار على البحر الأسود', 'كاتدرائية ألكسندر نيفسكي بصوفيا'],
    en: ['Rila Monastery', 'Seven Rila Lakes', 'Plovdiv Roman Theatre & Old Town', 'Nessebar & Sunny Beach', 'Alexander Nevsky Cathedral (Sofia)'],
  },
  hr: {
    ar: ['مدينة دوبروفنيك وأسوارها', 'بحيرات بليتفيتش الشلالية', 'قصر ديوكلتيانوس في سبليت', 'جزر هفار وكوركولا', 'أرينا بولا في إستريا'],
    en: ['Dubrovnik Old City Walls', 'Plitvice Lakes National Park', 'Diocletian’s Palace (Split)', 'Hvar & Korčula Islands', 'Pula Roman Arena'],
  },
  cz: {
    ar: ['جسر تشارلز وقلعة براغ', 'بلدة تشيسكي كروملوف', 'منتجع كارلوفي فاري الحراري', 'الساعة الفلكية في براغ', 'أخاديد البوهيميا السويسرية'],
    en: ['Charles Bridge & Prague Castle', 'Český Krumlov Old Town', 'Karlovy Vary Spa Town', 'Prague Astronomical Clock', 'Bohemian Switzerland Park'],
  },
  dk: {
    ar: ['ميناء نيهافن وحدائق تيفولي بكوبنهاغن', 'تمثال الحورية الصغيرة وقصر كرونبورغ', 'قرية ليغولاند بيلوند', 'منحدرات مونز كلينت البيضاء', 'جزر فارو وأرهوس'],
    en: ['Nyhavn & Tivoli Gardens (Copenhagen)', 'Kronborg Castle (Elsinore)', 'LEGOLAND Billund', 'Møns Klint White Cliffs', 'Aarhus ARoS & Old Town'],
  },
  ee: {
    ar: ['المدينة القديمة في تالين', 'حديقة لاهيما الوطنية', 'جزيرة ساريما وحصنها', 'أهوار بوج في سومآ', 'مدينة تارتو الجامعية'],
    en: ['Tallinn Medieval Old Town', 'Lahemaa National Park', 'Saaremaa Island & Castle', 'Soomaa National Park', 'Tartu Historic Center'],
  },
  fi: {
    ar: ['لابي وقرية روفانييمي لمشاهدة الشفق القطبي', 'قلعة سوومنلينا في هلسنكي', 'منطقة البحيرات الفنلندية (سايما)', 'فنادق الإيغلو الزجاجية', 'متنزه أوولانكا الوطني'],
    en: ['Lapland & Northern Lights (Rovaniemi)', 'Suomenlinna Sea Fortress (Helsinki)', 'Finnish Lakeland (Lake Saimaa)', 'Glass Igloo Arctic Resorts', 'Oulanka National Park'],
  },
  fr: {
    ar: ['برج إيفل ومتحف اللوفر بباريس', 'قصر فرساي', 'الريفييرا الفرنسية (نيس وكان)', 'جبل القديس ميشيل في نورماندي', 'قصور وادي اللوار وجبال الألب شاموني'],
    en: ['Eiffel Tower & Louvre (Paris)', 'Palace of Versailles', 'French Riviera (Nice & Cannes)', 'Mont-Saint-Michel', 'Loire Valley & Chamonix'],
  },
  de: {
    ar: ['قلعة نويشفانشتاين في بافاريا', 'بوابة براندنبورغ وجزيرة المتاحف ببرلين', 'الغابة السوداء ووادي الراين', 'كاتدرائية كولونيا', 'ميناء هامبورغ وميونيخ'],
    en: ['Neuschwanstein Castle (Bavaria)', 'Brandenburg Gate (Berlin)', 'Black Forest & Rhine Castles', 'Cologne Cathedral', 'Munich Marienplatz & Hamburg'],
  },
  gr: {
    ar: ['الأكروبوليس والبارثينون بأثينا', 'جزر سانتوريني وميكونوس', 'صخور ميتيورا المعلقة', 'جزيرة كريت وقصر كنوسوس', 'جزيرة رودس ومدينة ديلفي'],
    en: ['Acropolis of Athens', 'Santorini & Mykonos Islands', 'Meteora Monasteries', 'Crete & Palace of Knossos', 'Rhodes Old Town & Delphi'],
  },
  hu: {
    ar: ['مبنى البرلمان وحصن الصيادين ببودابست', 'حمامات سيشيني الحرارية', 'بحيرة بالاتون', 'منحنى الدانوب وقلعة إسترغوم', 'مدينة إيغر التاريخية'],
    en: ['Hungarian Parliament & Fisherman’s Bastion', 'Széchenyi Thermal Baths', 'Lake Balaton', 'Danube Bend & Esztergom', 'Eger Castle & Thermal Spa'],
  },
  is: {
    ar: ['البحيرة الزرقاء الحرارية', 'الطريق الذهبي وشلال غولفوس', 'الشفق القطبي والبحيرة الجليدية يوكولسارلون', 'شاطئ رينيسفيارا الرملي الأسود', 'شلال سكوجافوس'],
    en: ['Blue Lagoon Geothermal Spa', 'Golden Circle & Gullfoss', 'Jökulsárlón Glacier Lagoon', 'Reynisfjara Black Sand Beach', 'Skógafoss Waterfall'],
  },
  ie: {
    ar: ['منحدرات موهير الصخرية', 'حلقة كيري ومنتزه كيلارني', 'ممر العمالقة وجسر كاريك', 'كلية ترينيتي ومكتبتها بدبلن', 'صخرة كاشيل وجزر آران'],
    en: ['Cliffs of Moher', 'Ring of Kerry & Killarney', 'Trinity College Library (Dublin)', 'Rock of Cashel', 'Aran Islands & Connemara'],
  },
  it: {
    ar: ['الكولوسيوم بروما', 'قنوات البندقية وساحة سان ماركو', 'مدينة فلورنسا ومعرض أوفيزي', 'ساحل أمالفي وبومبي', 'برج بيزا وبحيرة كومو وجبال الدولوميت'],
    en: ['Colosseum & Roman Forum', 'Venice Canals & St. Mark’s', 'Florence Duomo & Uffizi', 'Amalfi Coast & Pompeii', 'Lake Como & Dolomites'],
  },
  xk: {
    ar: ['البلدة القديمة وجسر بريزرين الحجري', 'أخدود روغوفا وجبال بيجا', 'مغارة غاديميا الرخامية', 'مكتبة كوسوفو الوطنية في بريشتينا', 'شلالات ميروشا'],
    en: ['Prizren Old Town & Fortress', 'Rugova Canyon & Peja Mountains', 'Gadime Marble Cave', 'Pristina Center', 'Mirusha Waterfalls'],
  },
  lv: {
    ar: ['المدينة القديمة في ريغا وعمارة الآرت نوفو', 'منتزه غاويا الوطني وقلعة تورايدا', 'قصر روندالي', 'شواطئ يورمالا', 'شلالات كولديغا'],
    en: ['Riga Old Town & Art Nouveau', 'Gauja National Park & Turaida', 'Rundāle Palace', 'Jūrmala Baltic Coast', 'Kuldīga Waterfall'],
  },
  li: {
    ar: ['قلعة فادوتس الملكية', 'منتجع مالبون الجبلي للتزلج', 'مسار الأمراء وجبال الألب', 'قلعة غوتنبرغ', 'متحف فنون ليختنشتاين'],
    en: ['Vaduz Castle', 'Malbun Alpine Ski Resort', 'Fürstensteig Ridge Trail', 'Gutenberg Castle', 'Kunstmuseum Liechtenstein'],
  },
  lt: {
    ar: ['قلعة جزيرة تراكاي', 'المدينة القديمة في فيلنيوس وأوزوبيس', 'برزخ قورش والكثبان الرملية', 'تلة الصلبان في شياولياي', 'بالانغا الساحلية'],
    en: ['Trakai Island Castle', 'Vilnius Old Town & Užupis', 'Curonian Spit Sand Dunes', 'Hill of Crosses', 'Palanga Amber Pier'],
  },
  lu: {
    ar: ['البلدة القديمة وأنفاق بوك في لوكسمبورغ', 'قلعة فياندن', 'منطقة مولرتال (سويسرا الصغيرة)', 'وادي نهر الموزيل', 'قلعة بورشايد'],
    en: ['Luxembourg Old Quarters & Bock Casemates', 'Vianden Castle', 'Mullerthal (Little Switzerland)', 'Moselle Valley', 'Bourscheid Castle'],
  },
  mt: {
    ar: ['العاصمة التاريخية فاليتا', 'المدينة الصامتة مدينا', 'البحيرة الزرقاء في جزيرة كومينو', 'معابد هاجر قیم المغليثية', 'جزيرة غوزو وكهوفها'],
    en: ['Valletta Grand Harbour & Walls', 'Mdina Silent City', 'Blue Lagoon (Comino)', 'Ħaġar Qim Megalithic Temples', 'Gozo Island & Azure Cliffs'],
  },
  md: {
    ar: ['أورهيول فيكي الأثري والدير الصخري', 'سراديب كريكوفا وميليشتي ميشي التاريخية', 'حديقة شتيفان تشيل ماري في كيشيناو', 'دير كابريانا', 'قلعة سوروكا'],
    en: ['Orheiul Vechi Cave Monastery', 'Cricova Underground Cellars', 'Chișinău Central Parks', 'Căpriana Monastery', 'Soroca Fortress'],
  },
  mc: {
    ar: ['قصر الأمير في موناكو فيل', 'متحف علوم المحيطات', 'مرفأ هرقل واليخوت ومضمار الفورمولا 1', 'حديقة موناكو الاستوائية', 'ساحة مونت كارلو'],
    en: ['Prince’s Palace of Monaco', 'Oceanographic Museum', 'Port Hercule & F1 Circuit', 'Jardin Exotique', 'Monte Carlo Harbourfront'],
  },
  me: {
    ar: ['خليج كوتور والبلدة القديمة', 'جزيرة سفيتي ستيفان وبودفا', 'حديقة دورميتور وبحيرة بلاك وأخدود تارا', 'ضريح لوفتشين', 'بحيرة سكادار'],
    en: ['Bay of Kotor & Old Town', 'Sveti Stefan & Budva Riviera', 'Durmitor National Park & Tara Canyon', 'Lovćen Mausoleum', 'Lake Skadar'],
  },
  nl: {
    ar: ['قنوات أمستردام ومتحف ريكز وفان غوخ', 'حديقة زهور كوكنهوف', 'طواحين الهواء في زانس سخانس وكيندردايك', 'قرية خيتهورن المائية', 'أبراج روتردام الحديثة ولاهاي'],
    en: ['Amsterdam Canals & Rijksmuseum', 'Keukenhof Tulip Gardens', 'Kinderdijk & Zaanse Schans Windmills', 'Giethoorn Car-Free Village', 'Rotterdam Architecture & The Hague'],
  },
  mk: {
    ar: ['بحيرة أوهريد وكنائسها التاريخية', 'أخدود ماتكا بالقرب من سكوبيه', 'بازار سكوبيه القديم وجسر الحجر', 'منتزه مافروفو الوطني', 'أطلال هيراكليا لينكيستيس'],
    en: ['Lake Ohrid & Historic Old Town', 'Matka Canyon', 'Skopje Old Bazaar & Stone Bridge', 'Mavrovo National Park', 'Heraclea Lyncestis Ruins'],
  },
  no: {
    ar: ['المضائق البحرية (غيرانغير فيورد ونيروي فيورد)', 'صخرة بريكستولن وترولتونغا', 'مدينة بيرغن الخشبية (بريغن)', 'جزر لوفوتين والشفق القطبي في ترومسو', 'أوبرا أوسلو ومتحف الفايكنغ'],
    en: ['Geirangerfjord & Nærøyfjord', 'Pulpit Rock (Preikestolen) & Trolltunga', 'Bryggen Wharf (Bergen)', 'Lofoten Islands & Tromsø Aurora', 'Oslo Opera House & Vigeland Park'],
  },
  pl: {
    ar: ['المدينة القديمة وقلعة فافل في كراكوف', 'منجم الملح فيليتشكا', 'وارسو التاريخية وقصر الثقافة', 'ساحل غدانسك الملون', 'جبال تاترا ومنتجع زاكوباني'],
    en: ['Kraków Old Town & Wawel Castle', 'Wieliczka Salt Mine', 'Warsaw Old Town', 'Gdańsk Historic Waterfront', 'Zakopane & Tatra Mountains'],
  },
  pt: {
    ar: ['حي ألفاما وبرج بيليم في لشبونة', 'قصور سينترا الملونة', 'جسر ومدينة بورتو على نهر دورو', 'منحدرات وكهوف ألغارف (بيناغيل)', 'جزيرة ماديرا وجزر الأزور'],
    en: ['Lisbon Alfama & Belém Tower', 'Sintra Pena Palace', 'Porto Ribeira & Douro Valley', 'Algarve Benagil Cave & Cliffs', 'Madeira & Azores Islands'],
  },
  ro: {
    ar: ['قلعة بران وقلعة بيليش في ترانسيلفانيا', 'طريق ترانسفغاراشان الجبلي', 'المدينة القوطية سيغيشوارا وبراشوف', 'قصر البرلمان ببوخارست', 'دلتا الدانوب'],
    en: ['Bran Castle & Peleș Castle', 'Transfăgărășan Highway', 'Sighișoara & Brașov', 'Palace of the Parliament (Bucharest)', 'Danube Delta'],
  },
  ru: {
    ar: ['الساحة الحمراء والكرملين في موسكو', 'متحف الإرميتاج وقصور سانت بطرسبرغ', 'بحيرة بايكال الأعمق عالمياً', 'جزيرة كيزي في كاريليا', 'براكين كامشاتكا والحلقة الذهبية'],
    en: ['Red Square & Kremlin (Moscow)', 'Hermitage & Peterhof (St. Petersburg)', 'Lake Baikal', 'Kizhi Island Wooden Architecture', 'Kamchatka Volcanoes & Golden Ring'],
  },
  sm: {
    ar: ['أبراج سان مارينو الثلاثة على جبل تيتانو', 'المركز التاريخي وساحة الحرية', 'قصر بوبليكو', 'كنيسة سان مارينو', 'الإطلالات الجبلية على البحر الأدرياتيكي'],
    en: ['Three Towers of San Marino (Guaita)', 'Piazza della Libertà', 'Palazzo Pubblico', 'Mount Titano Cable Car', 'Historic Medieval Streets'],
  },
  rs: {
    ar: ['قلعة بلغراد (كاليمغدان) ومعبد سانت سافا', 'وادي أوفاتس الملتوي', 'حديقة تارا الوطنية وقطار شارغان 8', 'قلعة بتروفارادين في نوفي ساد', 'البوابة الحديدية (دجيرداب) على الدانوب'],
    en: ['Belgrade Fortress (Kalemegdan) & St. Sava', 'Uvac River Canyon', 'Tara National Park', 'Petrovaradin Fortress (Novi Sad)', 'Iron Gates (Đerdap) Gorge'],
  },
  sk: {
    ar: ['قلعة براتيسلافا والمدينة القديمة', 'جبال تاترا العليا وبحيرة شتربسكي بليسو', 'قلعة سبيش التاريخية', 'حديقة الجنة السلوفاكية', 'قلعة بوينيتسه الخيالية'],
    en: ['Bratislava Castle & Old Town', 'High Tatras & Štrbské Pleso', 'Spiš Castle', 'Slovak Paradise National Park', 'Bojnice Castle'],
  },
  si: {
    ar: ['بحيرة بليد وكنيسة الجزيرة', 'كهوف بوستوينا وقلعة بريدجاما', 'نهر سوتشا الزمردي وحديقة تريغلاف', 'مركز ليوبليانا وجسر التنانين', 'مدينة بيران الساحلية'],
    en: ['Lake Bled & Island Church', 'Postojna Cave & Predjama Castle', 'Triglav Park & Soča Valley', 'Ljubljana Triple Bridge', 'Piran Coastal Town'],
  },
  es: {
    ar: ['قصر الحمراء في غرناطة', 'كاتدرائية ساغرادا فاميليا ومباني غاودي ببرشلونة', 'متحف البرادو والقصر الملكي بمدريد', 'مسجد قرطبة وقصر إشبيلية', 'جزر البليار والكناري'],
    en: ['Alhambra Palace (Granada)', 'Sagrada Família & Park Güell (Barcelona)', 'Prado Museum & Royal Palace (Madrid)', 'Mezquita of Córdoba & Seville Alcázar', 'Mallorca & Canary Islands'],
  },
  se: {
    ar: ['البلدة القديمة غاملا ستان ومتحف فاسا بستوكهولم', 'أرخبيل ستوكهولم وجزيرة غوتلاند', 'لابي السويدية وفندق الجليد في جوكاسيارفي', 'قطبية أبيسكو لمشاهدة الشفق', 'مدينة مالمو وجسر أوريسند'],
    en: ['Gamla Stan & Vasa Museum (Stockholm)', 'Stockholm Archipelago & Gotland', 'Icehotel Jukkasjärvi (Lapland)', 'Abisko Aurora Sky Station', 'Malmö & Turning Torso'],
  },
  ch: {
    ar: ['جبل ماترهورن وزرمات', 'منطقة يونغفراو وإنترلاكن وبحيرة برينز', 'مدينة لوسيرن وجسر تشابل', 'بحيرة جنيف وقلعة شيون', 'شلالات الراين وزيورخ'],
    en: ['Matterhorn & Zermatt', 'Jungfraujoch & Interlaken', 'Lucerne Chapel Bridge', 'Chillon Castle & Lake Geneva', 'Rhine Falls & Zurich Old Town'],
  },
  ua: {
    ar: ['كاتدرائية القديسة صوفيا وبوشارسك لافرا بكييف', 'المدينة التاريخية في لفيف', 'جبال الكاربات وبوكوفيل', 'ساحل أوديسا ودار الأوبرا', 'قلعة كاميانيتس بوديلسكي'],
    en: ['Saint Sophia Cathedral & Kyiv Pechersk Lavra', 'Lviv Historic Center', 'Carpathian Mountains & Bukovel', 'Odesa Opera & Coast', 'Kamianets-Podilskyi Castle'],
  },
  gb: {
    ar: ['ساعة بيغ بن وبرج لندن وقصر باكنغهام', 'المرتفعات الاسكتلندية وقلعة إدنبرة', 'دائرة ستونهنج الحجرية ومدينة باث', 'منتزه ليك ديستريكت وسنودونيا', 'ممر العمالقة في أيرلندا الشمالية'],
    en: ['Big Ben, Tower of London & Buckingham Palace', 'Edinburgh Castle & Scottish Highlands', 'Stonehenge & Roman Baths', 'Lake District & Snowdonia', 'Giant’s Causeway (Northern Ireland)'],
  },
  va: {
    ar: ['كاتدرائية القديس بطرس وساحتها', 'متاحف الفاتيكان', 'كنيسة السيستين', 'حدائق الفاتيكان', 'قبة القديس بطرس البانورامية'],
    en: ['St. Peter’s Basilica & Square', 'Vatican Museums', 'Sistine Chapel', 'Vatican Gardens', 'St. Peter’s Dome Panorama'],
  },

  // === Africa (44) ===
  ao: {
    ar: ['شلالات كالاندولا العملاقة', 'فوهة ميرادورو دا لوا القمرية', 'خليج بايا أزول وكورنيش لواندا', 'صخور بونغو أندونغو السوداء', 'حديقة كيساما الوطنية'],
    en: ['Kalandula Falls', 'Miradouro da Lua (Viewpoint of the Moon)', 'Luanda Marginal & Ilha', 'Pungo Andongo Black Rocks', 'Kissama National Park'],
  },
  bj: {
    ar: ['القرية المائية غانفي', 'قصور أبومي الملكية', 'منتزه بندجاري للحيوانات البرية', 'طريق الذاكرة في أويدا', 'بورتو نوفو'],
    en: ['Ganvié Lake Village', 'Royal Palaces of Abomey', 'Pendjari National Park', 'Ouidah Historic Coast', 'Porto-Novo Grand Mosque & Museum'],
  },
  bw: {
    ar: ['دلتا أوكافانغو الطبيعية', 'حديقة تشوبي الوطنية للأفيال', 'صحراء كالاهاري وأحواض ماكغاديكغادي', 'تلال تسوديلو الصخرية', 'محمية موريمي'],
    en: ['Okavango Delta', 'Chobe National Park', 'Makgadikgadi Salt Pans', 'Tsodilo Hills', 'Moremi Game Reserve'],
  },
  bf: {
    ar: ['قناطر شلالات كارفيغيلا وقبب سيندو', 'آثار لوروبيني الحجرية', 'بحيرة تنغريلا لأفراس النهر', 'حديقة أرلي ومحمية بازينغا', 'قرية تيبيلي المزخرفة'],
    en: ['Sindou Peaks & Karfiguéla Falls', 'Ruins of Loropéni', 'Lake Tengrela Hippos', 'Nazinga Game Ranch', 'Tiébélé Painted Royal Court'],
  },
  bi: {
    ar: ['شواطئ بحيرة تنجانيقا ببوجمبورا', 'شلالات كاريرا', 'حديقة روسيزي الوطنية', 'محمية كيبيرا المطيرة', 'قرع طبول غيشورا الملكي'],
    en: ['Lake Tanganyika Shores', 'Karera Waterfalls', 'Rusizi National Park', 'Kibira National Park', 'Gishora Drum Sanctuary'],
  },
  cv: {
    ar: ['شواطئ جزيرة سال وبوا فيستا', 'بركان بيكو دو فوغو', 'وديان جزيرة سانتو أنتاو الخضراء', 'مينديلو في ساو فيسنتي', 'سيدادي فيلها في سانتياغو'],
    en: ['Sal & Boa Vista White Dunes', 'Pico do Fogo Volcano', 'Santo Antão Green Valleys', 'Mindelo (São Vicente)', 'Cidade Velha (Santiago)'],
  },
  cm: {
    ar: ['جبل الكاميرون البركاني', 'شلالات لوبو على المحيط في كريبي', 'قصر سلطان فومبان', 'محمية وازا الوطنية', 'بحيرة نيوس البركانية'],
    en: ['Mount Cameroon', 'Lobé Waterfalls (Kribi)', 'Foumban Royal Palace', 'Waza National Park', 'Limbe Botanical Gardens & Beaches'],
  },
  cf: {
    ar: ['محمية دزانغا سانغا لغوريلا السهول', 'شلالات بوالي في بانغي', 'حديقة مانوفو غوندا', 'نهر أوبانغي', 'غابات نغوتو'],
    en: ['Dzanga-Sangha Reserve', 'Boali Waterfalls', 'Manovo-Gounda St Floris Park', 'Ubangi Riverfront', 'Ngotto Rainforest'],
  },
  td: {
    ar: ['تشكيلات جبال إينيدي الصخرية', 'بحيرات أونيانغا في الصحراء', 'حديقة زاكوما الوطنية للطبيعة', 'جبال تيبستي البركانية', 'بحيرة تشاد'],
    en: ['Ennedi Massif & Natural Arches', 'Lakes of Ounianga', 'Zakouma National Park', 'Tibesti Mountains (Emi Koussi)', 'Lake Chad Basin'],
  },
  cg: {
    ar: ['حديقة أودزالا كوكوا للغابات المطيرة', 'أخاديد ديوسو في بوانت نوار', 'نهر الكونغو وشلالات لوفولوكاري', 'محمية ليزيو لونا', 'برازاڤيل وكنيسة سانت آن'],
    en: ['Odzala-Kokoua National Park', 'Gorges of Diosso (Pointe-Noire)', 'Congo River Rapids', 'Lésio-Louna Gorilla Reserve', 'Brazzaville Corniche'],
  },
  cd: {
    ar: ['بركان نيراغونغو في حديقة فيرونغا', 'غوريلا الجبال في كاهوزي بييغا', 'نهر الكونغو وشلالات ليفينغستون', 'حديقة غارامبا', 'محمية بونوبو لولا يا بونوبو'],
    en: ['Mount Nyiragongo & Virunga Park', 'Kahuzi-Biéga Gorilla Park', 'Congo River & Livingstone Falls', 'Lola ya Bonobo Sanctuary', 'Garamba National Park'],
  },
  ci: {
    ar: ['كاتدرائية ياموسوكرو الضخمة', 'مدينة غراند باسام التاريخية', 'شواطئ أسيني وساساندرا', 'حديقة تاي الوطنية', 'أبيدجان وحي بلاتو'],
    en: ['Basilica of Our Lady of Peace (Yamoussoukro)', 'Historic Town of Grand-Bassam', 'Assinie-Mafia Beaches', 'Taï National Park', 'Abidjan Plateau & Banco Park'],
  },
  gq: {
    ar: ['حديقة مونت ألين الوطنية', 'شواطئ لوبان في جزيرة بيوكو', 'بحيرات موكا البركانية وشلالات إيلوندي', 'كورنيش باتا وملابو', 'جزيرة كوريسكو'],
    en: ['Monte Alén National Park', 'Arena Blanca Beach (Bioko)', 'Moka Crater Lakes & Cascades', 'Malabo & Bata Seafronts', 'Corisco Island'],
  },
  er: {
    ar: ['مدينة أسمرة بعمارتها التراثية', 'أرخبيل دهلك والغوص بالبحر الأحمر', 'مدينة مصوع الساحلية العثمانية', 'جبال قوهيتو الأثرية', 'سكة حديد أسمرة – مصوع'],
    en: ['Asmara Modernist City', 'Dahlak Archipelago', 'Historic Massawa Port', 'Qohaito Plateau Ruins', 'Asmara-Massawa Mountain Railway'],
  },
  sz: {
    ar: ['وادي إزولفيني وصخرة سيببيبي', 'محمية هلاني الملكية', 'محمية ميليلوان ومخايا', 'منتزه مالولوتيا وشلالات فوفونياني', 'قرية مانتينغا الثقافية'],
    en: ['Ezulwini Valley & Sibebe Rock', 'Hlane Royal National Park', 'Mlilwane & Mkhaya Reserves', 'Malolotja National Park', 'Mantenga Cultural Village'],
  },
  et: {
    ar: ['كنائس لاليبيلا المنحوتة في الصخر', 'جبال سيمين وشلالات النيل الأزرق', 'منخفض داناكيل البركاني الملون', 'قلاع غوندر وبحيرة تانا', 'مسلات أكسوم وهارار المسورة'],
    en: ['Rock-Hewn Churches of Lalibela', 'Simien Mountains & Blue Nile Falls', 'Danakil Depression (Erta Ale)', 'Fasil Ghebbi (Gondar)', 'Aksum Obelisks & Harar Jugol'],
  },
  ga: {
    ar: ['حديقة لوبي ولوانغو الوطنية للأفيال والغوريلا', 'شلالات كونغو في إيفيندو', 'بوانت دينيس الساحلية', 'جبال كريستال', 'ليبرفيل وممشى الواجهة البحرية'],
    en: ['Loango & Lopé National Parks', 'Kongou Falls (Ivindo)', 'Pointe Denis Beaches', 'Crystal Mountains', 'Libreville Waterfront'],
  },
  gm: {
    ar: ['محمية أبو كو الطبيعية', 'دوائر واسو الحجرية الأثرية', 'جزيرة كونتا كينته ونهر غامبيا', 'غابة بيجيلو للقرود والطيور', 'شواطئ كوتو وكولولي'],
    en: ['Abuko Nature Reserve', 'Wassu Stone Circles', 'Kunta Kinteh Island & Gambia River', 'Bijilo Forest Park', 'Kotu & Kololi Atlantic Beaches'],
  },
  gh: {
    ar: ['حديقة كاكوم الوطنية والممشى المعلق', 'قلعتا كيب كوست وإلمينا', 'حديقة مولي الوطنية للسفاري', 'شلالات ولي وبحيرة فولتا', 'أسواق أكرا وكوماسي الثقافية'],
    en: ['Kakum Canopy Walkway', 'Cape Coast & Elmina Castles', 'Mole National Park', 'Wli Waterfalls & Lake Volta', 'Accra Jamestown & Kumasi'],
  },
  gn: {
    ar: ['مرتفعات فوتا جالون وشلالات كينكون', 'جبل نيمبا المحمي', 'جزر لوس قبالة كوناكري', 'شلالات جسر الله (لو فوال دو لا ماريي)', 'وادي دالابا'],
    en: ['Fouta Djallon Highlands & Kinkon Falls', 'Mount Nimba Strict Reserve', 'Îles de Los (Conakry)', 'Voile de la Mariée Falls', 'Dalaba Mountain Trails'],
  },
  gw: {
    ar: ['أرخبيل بيجاغوس وأفراس النهر البحرية', 'جزيرة بوباك وأورانغو', 'حي بيساو فيلهو التاريخي', 'بلدة كاشيو', 'بحيرة كوفادا'],
    en: ['Bijagós Archipelago', 'Orango & Bubaque Islands', 'Bissau Velho Old Quarter', 'Cacheu Historic Port', 'Cufada Lagoons'],
  },
  ke: {
    ar: ['محمية ماساي مارا الكبرى', 'حديقة أمبوسيلي وإطلالة كليمنجارو', 'شواطئ دياني ومومباسا ولامو', 'جبل كينيا وبحيرات الوادي المتصدع (ناكورو)', 'حديقة نيروبي الوطنية'],
    en: ['Maasai Mara National Reserve', 'Amboseli & Kilimanjaro Views', 'Diani Beach & Lamu Old Town', 'Mount Kenya & Lake Nakuru', 'Nairobi National Park'],
  },
  ls: {
    ar: ['شلالات ماليتسونياني في سيمونكونغ', 'ممر ساني باس ودراكنزبرغ', 'حديقة تسيهلانياني', 'كهوف كومي الصخرية', 'قرية تابا بوسيو'],
    en: ['Maletsunyane Falls (Semonkong)', 'Sani Pass & Maloti Mountains', 'Ts’ehlanyane National Park', 'Kome Cave Dwellings', 'Thaba Bosiu Plateau'],
  },
  lr: {
    ar: ['حديقة سابو الوطنية المطيرة', 'شواطئ روبرتس بورت لركوب الأمواج', 'جبل نيمبا الليبيري', 'شلالات كباتا', 'جزيرة بروفيدنس في مونروفيا'],
    en: ['Sapo National Park', 'Robertsport Surfing Coast', 'East Nimba Nature Reserve', 'Kpatawee Waterfalls', 'Providence Island (Monrovia)'],
  },
  mg: {
    ar: ['ممر أشجار الباوباب في موروندافا', 'منتزه تسينجي دي بيماراها الحجري', 'منتزه أنداسيبي وإيسالو', 'جزيرة نوسي بي', 'جزيرة سانت ماري لمشاهدة الحيتان'],
    en: ['Avenue of the Baobabs', 'Tsingy de Bemaraha Stone Forest', 'Isalo & Andasibe National Parks', 'Nosy Be Island', 'Île Sainte-Marie Whale Watching'],
  },
  mw: {
    ar: ['بحيرة ملاوي وأسماكها الملونة (كيب ماكلير)', 'جبل مولانجي', 'حديقة ليوندي الوطنية', 'هضبة زومبا ونييكا', 'جزيرة ليكوما'],
    en: ['Lake Malawi & Cape Maclear', 'Mount Mulanje', 'Liwonde National Park', 'Nyika & Zomba Plateaus', 'Likoma Island'],
  },
  ml: {
    ar: ['مدينة تمبكتو التاريخية', 'الجامع الكبير في جينيه', 'منحدرات باندياغارا (أرض الدوغون)', 'نهر النيجر في موبتي وسيغو', 'ضريح أسكيا في غاو'],
    en: ['Historic Timbuktu', 'Great Mosque of Djenné', 'Bandiagara Cliffs (Dogon Country)', 'Niger River at Mopti', 'Tomb of Askia (Gao)'],
  },
  mu: {
    ar: ['شلال تحت الماء وشبه جزيرة لو مورن', 'أرض السبعة ألوان في شاماريل', 'شواطئ غراند باي وإيل أو سيرف', 'حديقة بلاك ريفر غورجز', 'جزيرة رودريغز'],
    en: ['Le Morne Brabant & Underwater Waterfall', 'Chamarel Seven Colored Earths', 'Île aux Cerfs & Grand Baie', 'Black River Gorges National Park', 'Rodrigues Island'],
  },
  mz: {
    ar: ['أرخبيل بازاروتو (بنجويرا)', 'أرخبيل كيريمباس وجزيرة موزمبيق', 'شاطئ توفو للغوص مع أسماك المانتا', 'حديقة غورونغوسا الوطنية', 'خليج مابوتو'],
    en: ['Bazaruto Archipelago', 'Island of Mozambique & Quirimbas', 'Tofo Beach Diving', 'Gorongosa National Park', 'Maputo & Ponta do Ouro'],
  },
  na: {
    ar: ['كثبان سوسوسفلي وديدفلي الحمراء', 'حديقة إيتوشا الوطنية', 'أخدود نهر فيش', 'ساحل الهياكل العظمية (سكيليتون كوست)', 'سواكوبموند وخليج والفيس'],
    en: ['Sossusvlei & Deadvlei Dunes', 'Etosha National Park', 'Fish River Canyon', 'Skeleton Coast', 'Swakopmund & Walvis Bay'],
  },
  ne: {
    ar: ['جبال آيير وصحراء تينيري', 'المدينة القديمة في أغاديز وجامعها الطيني', 'محمية زرافات كوريه', 'الحديقة الوطنية W', 'نهر النيجر في نيامي'],
    en: ['Aïr Mountains & Ténéré Desert', 'Agadez Old Town & Mud Mosque', 'Kouré Giraffe Reserve', 'W National Park', 'Niger River at Niamey'],
  },
  ng: {
    ar: ['صخرة زوما وحديقة يانكاري', 'أولومو روك في أبيوكوتا', 'بحيرات وشواطئ لاغوس وجزيرة فيكتوريا', 'غابة أوسون-أوسوغبو المقدسة', 'منتجع أوبودو الجبلي'],
    en: ['Zuma Rock & Yankari National Park', 'Olumo Rock (Abeokuta)', 'Lagos Beaches & Lekki Conservation', 'Osun-Osogbo Sacred Grove', 'Obudu Mountain Resort'],
  },
  rw: {
    ar: ['حديقة البراكين الوطنية وغوريلا الجبال', 'غابة نيونغوي والممشى المعلق', 'حديقة أكاغيرا للسفاري', 'بحيرة كيفو', 'مدينة كيغالي النظيفة ومعرضها التذكاري'],
    en: ['Volcanoes National Park (Mountain Gorillas)', 'Nyungwe Forest Canopy Walk', 'Akagera National Park', 'Lake Kivu', 'Kigali Cultural & Convention Quarter'],
  },
  st: {
    ar: ['قمة بيكو كاو غراندي البركانية', 'شواطئ برينسيبي وأوبو الوطنية', 'رولاس عند خط الاستواء', 'جزيرتا ساو تومي وبرينسيبي', 'مزارع الكاكاو التاريخية (روساس)'],
    en: ['Pico Cão Grande Spire', 'Ôbo National Park & Príncipe', 'Ilhéu das Rolas Equator', 'São Tomé Waterfront', 'Historic Cocoa Roças'],
  },
  sn: {
    ar: ['جزيرة غوري قبالة داكار', 'البحيرة الوردية (لاك ريتبا)', 'محمية دجودج للطيور', 'شواطئ سالي وكازامانس', 'نصب النهضة الأفريقية وسانت لويس'],
    en: ['Gorée Island', 'Lake Retba (Pink Lake)', 'Djoudj National Bird Sanctuary', 'Saly & Casamance Beaches', 'Saint-Louis & Dakar Renaissance'],
  },
  sc: {
    ar: ['شاطئ آنس سورس دارجنت في لا ديغ', 'محمية فالي دو ماي في براسلين', 'جزيرة ماهي وفيكتوريا', 'جزر ألدابرا المرجانية للسلاحف', 'شاطئ آنس لاتسيو'],
    en: ['Anse Source d’Argent (La Digue)', 'Vallée de Mai (Praslin)', 'Mahé & Morne Seychellois', 'Aldabra Atoll Tortoises', 'Anse Lazio Beach'],
  },
  sl: {
    ar: ['شواطئ شبه جزيرة فريتاون (ريفر نامبر تو)', 'محمية تاكوغاما للشمبانزي', 'جزر الموز (بانانا آيلاندز)', 'حديقة تياواي', 'جزيرة بونتي التاريخية'],
    en: ['River Number Two Beach', 'Tacugama Chimpanzee Sanctuary', 'Banana Islands', 'Tiwai Island Wildlife Sanctuary', 'Bunce Island'],
  },
  za: {
    ar: ['جبل الطاولة وكيب بوينت في كيب تاون', 'حديقة كروغر الوطنية للسفاري', 'طريق الحديقة (غاردن روت)', 'أخدود نهر بلايد وجبال دراكنزبرغ', 'جزيرة روبن وشواطئ ديربان'],
    en: ['Table Mountain & Cape Point (Cape Town)', 'Kruger National Park', 'The Garden Route', 'Blyde River Canyon & Drakensberg', 'Robben Island & Durban'],
  },
  ss: {
    ar: ['أهوار السد (أكبر المستنقعات عالمياً)', 'حديقة بوما الوطنية وهجرة الظباء', 'حديقة نيمولي على النيل الأبيض', 'جبال إيماتونغ', 'ضفاف النيل الأبيض في جوبا'],
    en: ['Sudd Wetlands', 'Boma National Park', 'Nimule National Park', 'Imatong Mountains', 'White Nile Waterfront (Juba)'],
  },
  tz: {
    ar: ['جبل كليمنجارو الأعلى بأفريقيا', 'سهل سيرينغيتي وفوهة نغورونغورو', 'جزيرة زنجبار وستون تاون وشواطئها', 'حديقة تارانغيري وبحيرة مانيارا', 'جزيرة بيمبا ومافيا للغوص'],
    en: ['Mount Kilimanjaro', 'Serengeti & Ngorongoro Crater', 'Zanzibar Stone Town & Nungwi', 'Tarangire & Lake Manyara', 'Mafia & Pemba Diving'],
  },
  tg: {
    ar: ['كوتاماكو وبيوتها الطينية البرجية', 'بحيرة توغو وشواطئ لومي', 'جبل أغو وشلالات كبالمي', 'محمية فازاو مالفكاسا', 'غابة أنيهو'],
    en: ['Koutammakou Mud Towerhouses', 'Lake Togo & Lomé Coast', 'Mount Agou & Kpalimé Falls', 'Fazao-Malfakassa National Park', 'Aného Lagoon'],
  },
  ug: {
    ar: ['حديقة بويندي لغوريلا الجبال', 'شلالات مورشيسون ومنبع النيل في جينجا', 'حديقة الملكة إليزابيث', 'جبال روينزوري (جبال القمر)', 'بحيرة بونيوني'],
    en: ['Bwindi Impenetrable Forest', 'Murchison Falls & Source of the Nile', 'Queen Elizabeth National Park', 'Rwenzori Mountains', 'Lake Bunyonyi'],
  },
  zm: {
    ar: ['شلالات فيكتوريا (موسي أو تونيا)', 'حديقة جنوب لوانغوا للسفاري', 'نهر زامبيزي السفلي', 'بحيرة كاريبا', 'حديقة كافو الوطنية'],
    en: ['Victoria Falls (Mosi-oa-Tunya)', 'South Luangwa National Park', 'Lower Zambezi National Park', 'Lake Kariba', 'Kafue National Park'],
  },
  zw: {
    ar: ['شلالات فيكتوريا الجانب الزيمبابوي', 'أطلال زيمبابوي العظمى', 'حديقة هوانغي الوطنية', 'تلال ماتوبو ومرتفعات نياناغا', 'حديقة مانا بولز'],
    en: ['Victoria Falls (Zimbabwe Side)', 'Great Zimbabwe Ruins', 'Hwange National Park', 'Matobo Hills & Nyanga', 'Mana Pools National Park'],
  },

  // === North/Central America & Caribbean (23) ===
  ag: {
    ar: ['ميناء نيلسون التاريخي (إنجليش هاربر)', 'شواطئ أنتيغوا الـ365 (شاطئ ديكينسون)', 'شيرلي هايتس', 'جسر الشيطان الصخري', 'جزيرة باربودا ومحمية الفرقاطة'],
    en: ['Nelson’s Dockyard (English Harbour)', 'Dickenson Bay & Half Moon Bay', 'Shirley Heights Lookout', 'Devil’s Bridge Arch', 'Barbuda Frigate Bird Sanctuary'],
  },
  bs: {
    ar: ['شواطئ إكسوما والمياه الفيروزية', 'منتجع أتلانتس وجزيرة الفردوس في ناساو', 'شاطئ هاربور ذو الرمال الوردية', 'الثقب الأزرق العميق في دينز', 'جزر أباكو وأندروس'],
    en: ['Exuma Cays & Pig Beach', 'Atlantis & Paradise Island (Nassau)', 'Harbour Island Pink Sands', 'Dean’s Blue Hole', 'Andros Barrier Reef'],
  },
  bb: {
    ar: ['كهف هاريسون الكلسي', 'بريدجتاون التاريخية وحاميتها', 'شاطئ كرين وباثشيبا', 'حديقة هانت النباتية', 'شاطئ كارلايل باي'],
    en: ['Harrison’s Cave', 'Historic Bridgetown & Garrison', 'Bathsheba & Crane Beach', 'Hunte’s Gardens', 'Carlisle Bay Marine Park'],
  },
  bz: {
    ar: ['الثقب الأزرق العظيم والشعاب المرجانية', 'جزر آمبرغريس كي وكاي كوكر', 'أطلال المايا كاراكول وشونانتونيتش', 'كهف أكتون تونيتشيل موكنال', 'محمية كوكسكومب لليغوار'],
    en: ['Great Blue Hole & Barrier Reef', 'Ambergris Caye & Caye Caulker', 'Xunantunich & Caracol Maya Ruins', 'ATM Cave', 'Cockscomb Basin Jaguar Preserve'],
  },
  ca: {
    ar: ['شلالات نياغارا وبرج CN في تورونتو', 'منتزه بانف وبحيرة لويز في جبال الروكي', 'البلدة القديمة في كيبيك ومونتريال', 'مدينة فانكوفر ومتنزه ستانلي', 'الشفق القطبي في يلونايف'],
    en: ['Niagara Falls & Toronto CN Tower', 'Banff National Park & Lake Louise', 'Old Quebec & Old Montreal', 'Vancouver Stanley Park', 'Yellowknife Aurora & Jasper'],
  },
  cr: {
    ar: ['بركان أرينال والينابيع الساخنة', 'غابات السحاب في مونتيفيردي', 'حديقة مانويل أنطونيو الوطنية', 'شواطئ تاماريندو ونوسبارا', 'تورتوغيرو للسلاحف البحرية'],
    en: ['Arenal Volcano & Hot Springs', 'Monteverde Cloud Forest', 'Manuel Antonio National Park', 'Guanacaste & Tamarindo Beaches', 'Tortuguero National Park'],
  },
  cu: {
    ar: ['هافانا القديمة والماليكون', 'وادي فينياليس ومزارع التبغ', 'مدينة ترينيداد الملونة', 'شواطئ فاراديرو وكايو كوكو', 'قلعة مورو في سانتياغو دي كوبا'],
    en: ['Old Havana & El Malecón', 'Viñales Valley', 'Historic Trinidad', 'Varadero & Cayo Coco Beaches', 'Castillo del Morro (Santiago)'],
  },
  dm: {
    ar: ['بحيرة الغليان (Boiing Lake) وشلالات ترافالغار', 'شاطئ شامبين البركاني للفقاعات', 'وادي الخراب ومحمية مورن تروا بيتون', 'أخدود تيتو المائي', 'حوض الزمرد (إيمرالد بول)'],
    en: ['Boiling Lake & Trafalgar Falls', 'Champagne Reef Geothermal Bubbles', 'Morne Trois Pitons Park', 'Titou Gorge', 'Emerald Pool'],
  },
  do: {
    ar: ['شواطئ بونتا كانا وبافارو', 'المنطقة الاستعمارية في سانتو دومينغو', 'جزيرة ساونا', 'شلالات داماجاوا وبويرتو بلاتا', 'شبه جزيرة سامانا لمشاهدة الحيتان'],
    en: ['Punta Cana & Bávaro Beaches', 'Colonial Zone (Santo Domingo)', 'Saona Island', '27 Waterfalls of Damajagua', 'Samaná Bay Whale Watching'],
  },
  sv: {
    ar: ['بركان سانتا آنا وبحيرة كواتيبيكي', 'طريق الزهور (روتا دي لاس فلوريس)', 'شاطئ التونكو لركوب الأمواج', 'المركز التاريخي لسان سلفادور', 'آثار خويا دي سيرين'],
    en: ['Santa Ana Volcano & Lake Coatepeque', 'Ruta de las Flores', 'El Tunco Surf Coast', 'San Salvador Historic Center', 'Joya de Cerén Maya Site'],
  },
  gd: {
    ar: ['شاطئ غراند آنس في سانت جورجز', 'متنزه المنحوتات تحت الماء في مولينيير', 'شلالات أنانديل وكونكورد', 'بحيرة غراند إيتانغ البركانية', 'جزيرة كارياكو'],
    en: ['Grand Anse Beach', 'Molinere Underwater Sculpture Park', 'Annandale & Concord Falls', 'Grand Etang Crater Lake', 'Carriacou Island'],
  },
  gt: {
    ar: ['مدينة تيكال الأثرية للمايا', 'بحيرة أتيتلان بين البراكين', 'مدينة أنتيغوا غواتيمالا الاستعمارية', 'تراسات سيموك شامبي المائية', 'سوق تشيتشيكاستينانغو'],
    en: ['Tikal Maya Ruins', 'Lake Atitlán & Volcanoes', 'Antigua Guatemala', 'Semuc Champey Limestone Pools', 'Chichicastenango Market'],
  },
  ht: {
    ar: ['قلعة لافيريير وقصر سان سوسي', 'برك باسين بلو المائية في جاكميل', 'شواطئ لابادي وكاب هايتيان', 'جزيرة إيل آ فاش', 'المركز الثقافي في بورت أو برنس'],
    en: ['Citadelle Laferrière & Sans-Souci', 'Bassin Bleu Pools (Jacmel)', 'Labadee & Cap-Haïtien Coast', 'Île-à-Vache', 'Port-au-Prince Artisan Quarter'],
  },
  hn: {
    ar: ['جزيرة رواتان والشعاب المرجانية', 'آثار المايا في كوبان', 'منتزه بيكو بونيتو', 'بحيرة يوهوا', 'محمية ريو بلاتانو'],
    en: ['Roatán & Bay Islands Coral Reefs', 'Copán Maya Ruins', 'Pico Bonito National Park', 'Lake Yojoa', 'Río Plátano Biosphere'],
  },
  jm: {
    ar: ['شلالات نهر دان في أوتشو ريوس', 'شاطئ السبعة أميال ومنحدرات نيغريل', 'الجبال الزرقاء ومتحف بوب مارلي في كينغستون', 'البحيرة المضيئة وشاطئ بورت أنطونيو', 'أخاديد نهر ريو غراندي'],
    en: ['Dunn’s River Falls (Ocho Rios)', 'Seven Mile Beach (Negril)', 'Blue Mountains & Bob Marley Museum', 'Blue Lagoon (Port Antonio)', 'YS Falls & Luminous Lagoon'],
  },
  mx: {
    ar: ['هرم تشيتشن إيتزا وشواطئ كانكون وتولوم', 'مدينة مكسيكو وتيوتيهواكان', 'مدينة واهاكا التاريخية', 'منطقة كابو سان لوكاس والبحر الكاريبي', 'الأودية النحاسية وحفر السينوتي'],
    en: ['Chichén Itzá, Cancún & Tulum', 'Mexico City & Teotihuacán', 'Oaxaca & Monte Albán', 'Cabo San Lucas Arch', 'Yucatán Cenotes & Copper Canyon'],
  },
  ni: {
    ar: ['مدينة غرناطة الملونة وبحيرة نيكاراغوا', 'جزيرة أوميتيبي البركانية', 'مدينة ليون وبركان سيرو نيغرو', 'جزر الذرة (كورن آيلاندز)', 'ساحل سان خوان ديل سور'],
    en: ['Granada Colonial Town & Isletas', 'Ometepe Volcanic Island', 'León Cathedral & Cerro Negro', 'Corn Islands Caribbean Reefs', 'San Juan del Sur Coast'],
  },
  pa: {
    ar: ['قناة بنما وأقفال ميرافلوريس', 'الحي التاريخي كاسكو فييخو', 'جزر سان بلاس وبوكاس ديل تورو', 'مرتفعات بوكيتي والقهوة', 'غابة سوبيرانيا وجسر الأمريكتين'],
    en: ['Panama Canal (Miraflores Locks)', 'Casco Viejo (Panama City)', 'San Blas & Bocas del Toro Islands', 'Boquete Cloud Forest', 'Biomuseo & Soberanía Park'],
  },
  kn: {
    ar: ['قلعة بريمستون هيل التراثية', 'سكة حديد السكر التاريخية في سانت كيتس', 'شاطئ بينيز وقمة نيفيس في نيفيس', 'خليج كوكليشيل وتيموثي هيل', 'صخور وينغفيلد مانور'],
    en: ['Brimstone Hill Fortress', 'St. Kitts Scenic Railway', 'Pinney’s Beach & Nevis Peak', 'Timothy Hill Overlook', 'Romney Manor & Batik'],
  },
  lc: {
    ar: ['قمتا بيتون التوأم الشاهقتان', 'شواطئ سوفريير وكبريت البركان الحراري', 'خليج رودني وجزيرة بيجون', 'شلالات دايموند والنباتات الاستوائية', 'خليج ماريغو'],
    en: ['The Pitons (Gros & Petit Piton)', 'Sulphur Springs & Soufrière', 'Pigeon Island & Rodney Bay', 'Diamond Falls Botanical Gardens', 'Marigot Bay'],
  },
  vc: {
    ar: ['أرخبيل الغرينادين وجزيرة بيكيا وتوباغو كايز', 'بركان لا سوفريير', 'شلالات دارك فيو وشاطئ مورو روك', 'حديقة سانت فنسنت النباتية الأقدم', 'حصن تشارلوت في كينغستاون'],
    en: ['Tobago Cays Marine Park & Bequia', 'La Soufrière Volcano', 'Dark View Falls', 'St. Vincent Botanic Gardens', 'Fort Charlotte (Kingstown)'],
  },
  tt: {
    ar: ['محمية كاريوني للطيور وشواطئ ماراكاس باي', 'شاطئ نايلون بول ومحمية ماين ريدج في توباغو', 'بحيرة القار الطبيعية في لا بريا', 'شلالات أرغول في توباغو', 'المملكة الملكية وحديقة سافانا كوينز'],
    en: ['Maracas Bay & Caroni Bird Sanctuary', 'Nylon Pool & Pigeon Point (Tobago)', 'Pitch Lake (La Brea)', 'Argyle Waterfall', 'Queen’s Park Savannah (Port of Spain)'],
  },
  us: {
    ar: ['تمثال الحرية وسنترال بارك بنيويورك', 'الأخدود العظيم (غراند كانيون) ويلوستون', 'جسر البوابة الذهبية في سان فرانسيسكو وهوليوود', 'واشنطن العاصمة ومتاحف سميثسونيان', 'جزر هاواي ومنتجعات ميامي وألاسكا'],
    en: ['Statue of Liberty & Central Park (NYC)', 'Grand Canyon & Yellowstone National Park', 'Golden Gate Bridge & Yosemite', 'Washington D.C. National Mall', 'Hawaii Volcanoes & Alaska Glaciers'],
  },

  // === South America (12) ===
  ar: {
    ar: ['شلالات إيغوازو العملاقة', 'نهر الجليد بيريتو مورينو وباتاغونيا', 'أحياء بوينس آيرس التراثية', 'جبال السبعة ألوان في سالتا وخوخوي', 'أوشوايا نهاية العالم ومرتفعات باريولوتشي'],
    en: ['Iguazú Falls', 'Perito Moreno Glacier (Patagonia)', 'Buenos Aires (La Boca & Recoleta)', 'Salta & Humahuaca Colored Hills', 'Bariloche Lakes & Ushuaia'],
  },
  bo: {
    ar: ['صحراء سالار دي أويوني الملحية العاكسة', 'بحيرة تيتيكاكا وجزيرة الشمس', 'مدينة لا باز والتلفريك المعلق', 'طريق يونغاس والجبال الملونة', 'المدينة الفضية في بوتوسي وسوكري'],
    en: ['Salar de Uyuni Salt Flats', 'Lake Titicaca & Isla del Sol', 'La Paz Mi Teleférico', 'Sucre White City & Potosí', 'Madidi National Park'],
  },
  br: {
    ar: ['تمثال المسيح الفادي وشواطئ كوباكابانا في ريو', 'شلالات إيغواسو الجانب البرازيلي', 'غابات الأمازون المطيرة في ماناوس', 'ساحل باهيا وسلفادور وأرخبيل فرناندو دي نورونيا', 'كثبان وبحيرات لينسويس مارانينسيس'],
    en: ['Christ the Redeemer & Copacabana (Rio)', 'Iguaçu Falls', 'Amazon Rainforest (Manaus)', 'Lençóis Maranhenses Dunes', 'Fernando de Noronha & Salvador'],
  },
  cl: {
    ar: ['حديقة توريس ديل باين في باتاغونيا', 'صحراء أتاكاما ووادي القمر', 'جزيرة القيامة (رابا نوي) وتماثيل المواي', 'مدينة فالبارايسو الملونة', 'منطقة البحيرات والبراكين في بوكون'],
    en: ['Torres del Paine National Park', 'Atacama Desert & Valle de la Luna', 'Easter Island (Rapa Nui)', 'Valparaíso Colorful Hills', 'Pucón Lakes & Volcanoes'],
  },
  co: {
    ar: ['مدينة قرطاجنة المسورة على الكاريبي', 'وادي كوكورا وأشجار النخيل الشاهقة', 'مدينة ميديين وجواتابيه', 'منتزه تايرونا الوطني', 'المتحف الذهبي وتلة مونسراتي في بوغوتا'],
    en: ['Cartagena Walled City', 'Cocora Valley Wax Palms', 'Medellín & Guatapé Rock', 'Tayrona National Park', 'Bogotá Gold Museum & Monserrate'],
  },
  ec: {
    ar: ['جزر غالاباغوس وفريديتها الفطرية', 'المركز التاريخي لكيتو ونصب خط الاستواء', 'سوق أوتافالو وفوهة بحيرة كيلوتوا', 'بركان كوتوباكسي', 'شلالات بانيوس والأمازون الإكوادوري'],
    en: ['Galápagos Islands', 'Historic Quito & Mitad del Mundo', 'Quilotoa Crater Lake & Otavalo', 'Cotopaxi Volcano', 'Baños Waterfalls & Amazon'],
  },
  gy: {
    ar: ['شلالات كاييتور الأطول أحادية السقوط', 'شلالات أوريندويا وغابات إيووكراما', 'سافانا روبونوني', 'جورجتاون وكاتدرائية القديس جورج الخشبية', 'منتزه شيل بيتش'],
    en: ['Kaieteur Falls', 'Iwokrama Canopy Walkway', 'Rupununi Savannah', 'Georgetown Historic Wooden Quarter', 'Shell Beach'],
  },
  py: {
    ar: ['شلالات سالتوس ديل مونداي وسد إيتايبو', 'بعثات الغواراني اليسوعية التاريخية', 'منطقة التشكو البرية', 'البلازا والحي القديم في أسونسيون', 'بحيرة يباكاراي'],
    en: ['Saltos del Monday & Itaipu Dam', 'Jesuit Missions of La Santísima Trinidad', 'Gran Chaco Wildlife Region', 'Asunción Historic Center', 'Ypacaraí Lake'],
  },
  pe: {
    ar: ['مدينة ماتشو بيتشو والوادي المقدس', 'مدينة كوزكو وجبل قوس قزح (فينيكوكا)', 'بحيرة تيتيكاكا والجزر العائمة', 'خطوط نازكا الصحراوية', 'واحة هواكاتشينا والحي التاريخي في ليما'],
    en: ['Machu Picchu & Sacred Valley', 'Cusco & Rainbow Mountain', 'Lake Titicaca Floating Islands', 'Nazca Lines', 'Huacachina Oasis & Lima Historic Center'],
  },
  sr: {
    ar: ['المركز الخشبي التاريخي في باراماريبو', 'محمية وسط سورينام الطبيعية وجوليانابيرغ', 'نهر سورينام وبحيرة بروكوبوندو', 'محمية غاليبي للسلاحف', 'قلعة زيلانديا'],
    en: ['Historic Inner City of Paramaribo', 'Central Suriname Nature Reserve', 'Brokopondo Reservoir & Raleighvallen', 'Galibi Nature Reserve', 'Fort Zeelandia'],
  },
  uy: {
    ar: ['منتجع وشواطئ بونتا ديل إستي', 'الحي التاريخي في كولونيا ديل ساكرامينتو', 'شاطئ لا رامبلا والمدينة القديمة في مونتيفيديو', 'ساحل كابو بولونيو ولا بالوما', 'منتزه سانتا تيريزا'],
    en: ['Punta del Este Beaches & Casapueblo', 'Colonia del Sacramento Historic Quarter', 'Montevideo La Rambla & Ciudad Vieja', 'Cabo Polonio Coastal Dunes', 'Santa Teresa National Park'],
  },
  ve: {
    ar: ['شلالات آنجل الأعلى في العالم بمتنزه كانايما', 'جبل رورايما المسطح', 'أرخبيل لوس روكيس الكاريبي', 'تلفريك ميريدا جبال الأنديز', 'صحراء كورون الكثبانية'],
    en: ['Angel Falls (Canaima National Park)', 'Mount Roraima Tepui', 'Los Roques Archipelago', 'Mérida Andes Cable Car', 'Médanos de Coro Dunes'],
  },

  // === Oceania (14) ===
  au: {
    ar: ['دار أوبرا سيدني وجسر الميناء', 'الحاجز المرجاني العظيم', 'صخرة أولورو في قلب الصحراء', 'طريق المحيط العظيم والصخور الاثني عشر', 'شاطئ بونداي وجبال بلو ماونتنز'],
    en: ['Sydney Opera House & Harbour Bridge', 'Great Barrier Reef', 'Uluru (Ayers Rock)', 'Great Ocean Road & Twelve Apostles', 'Bondi Beach & Blue Mountains'],
  },
  fj: {
    ar: ['جزر مامانوكا وياساوا الفيروزية', 'الساحل المرجاني وشلالات تافوروا في تافيوني', 'جزيرة مالمالا وحديقة كولا البيئية', 'متحف فيجي في سوفا', 'القرية التراثية نافالا'],
    en: ['Mamanuca & Yasawa Islands', 'Taveuni Bouma Heritage Park', 'Coral Coast & Sigatoka Dunes', 'Fiji Museum (Suva)', 'Navala Traditional Village'],
  },
  ki: {
    ar: ['أتول تاراوا وبحيراتها المرجانية', 'جزيرة كيريتيماتي (عيد الميلاد) لمراقبة الطيور', 'محمية جزر فينيكس البحرية', 'شواطئ أبيماما وبوتاريتاري', 'قرى المانيابا التراثية'],
    en: ['Tarawa Atoll Lagoons', 'Kiritimati (Christmas Island) Birdlife', 'Phoenix Islands Protected Area', 'Abemama & Butaritari Beaches', 'Traditional Maneaba Cultural Halls'],
  },
  mh: {
    ar: ['ماجورو والبحيرة الزرقاء (أرنو أتول)', 'بيكيني أتول التاريخية للغوص', 'جزر أيلينغلاب لاب', 'شاطئ لورا المرجاني', 'متحف أليلي'],
    en: ['Majuro & Arno Atoll Lagoons', 'Bikini Atoll Diving Heritage', 'Laura Beach', 'Mili Atoll', 'Alele Museum'],
  },
  fm: {
    ar: ['آثار نان مادول الحجرية في بوهنباي', 'لاجون تشووك للغوص التاريخي', 'شلالات كيبيروهي في بوهنباي', 'جزيرة ياب والحجارة النقدية العملاقة', 'كوسراي وشعابها البكر'],
    en: ['Nan Madol Megalithic City (Pohnpei)', 'Chuuk Lagoon Wreck Diving', 'Kepirohi Waterfall', 'Yap Stone Money Villages', 'Kosrae Mangrove Channels'],
  },
  nr: {
    ar: ['خليج أنيبير الصخري الجميل', 'بحيرة بوادا الاستوائية', 'هضبة توبسايد بإطلالتها البانورامية', 'مرفأ قوارب ناورو', 'آبار موكوا الجوفية'],
    en: ['Anibare Bay Limestone Pinnacles', 'Buada Lagoon', 'Command Ridge & Topside', 'Moqua Well Underground Cave', 'Nauru Coastal Walk'],
  },
  nz: {
    ar: ['مضيق ميلفورد ساوند في الجزيرة الجنوبية', 'كوينزتاون عاصمة المغامرات', 'هضاب هوبيتون وينابيع روتوروا الحرارية', 'جبل كوك (أوراكي) ونهر فوكس الجليدي', 'أوكلاند وجزيرة وايهيكي'],
    en: ['Milford Sound (Fiordland)', 'Queenstown & Lake Wakatipu', 'Rotorua Geothermal & Hobbiton', 'Aoraki / Mount Cook', 'Auckland & Waiheke Island'],
  },
  pw: {
    ar: ['جزر الصخور (روك آيلاندز) والبحيرة اللبنية', 'بحيرة قناديل البحر في إيل مالكي', 'نغاردماو وشلالاتها', 'الجسر الأزرق والغوص في بلو كورنر', 'المجلس التقليدي باي في كورور'],
    en: ['Rock Islands Southern Lagoon', 'Jellyfish Lake & Milky Way Lagoon', 'Blue Corner Reef Diving', 'Ngardmau Waterfalls', 'Belau National Museum & Bai'],
  },
  pg: {
    ar: ['طريق كوكودا وجبال أوين ستانلي', 'وادي سيبك وجبال هاغن الثقافية', 'خليج ميلن وشعاب كيمبي المرجانية', 'براكين راباول ومينائها', 'محمية طيور الجنة في بورت مورسبي'],
    en: ['Kokoda Track & Owen Stanley Range', 'Sepik River & Mount Hagen', 'Kimbe Bay & Milne Bay Reefs', 'Rabaul Volcanoes (Tavurvur)', 'Varirata National Park'],
  },
  ws: {
    ar: ['خندق تو سوا المائي الساحر', 'منحدرات الحمم في ألوفاغا بسافاي', 'شلالات باباسيا الصخرية الانزلاقية', 'شاطئ لالومانو الرملي الأبيض', 'متحف روبرت لويس ستيفنسون في أبيا'],
    en: ['To Sua Ocean Trench', 'Alofaaga Blowholes (Savai’i)', 'Lalomanu Beach', 'Papaseea Sliding Rocks', 'Robert Louis Stevenson Museum'],
  },
  sb: {
    ar: ['بحيرة ماروفو الشاسعة في جزر نيو جورجيا', 'جزيرة غوادالكانال والشلالات الماتانيكو', 'جزر فلوريدا وكينيدي', 'شلالات تينارو', 'كهوف السكول وشواطئ غيزو'],
    en: ['Marovo Lagoon', 'Guadalcanal & Tenaru Falls', 'Gizo Reefs & Kennedy Island', 'Rennell Island (East Rennell)', 'Mataniko Waterfalls'],
  },
  to: {
    ar: ['جزر فافاو والسباحة مع الحيتان الحدباء', 'الثلاثي الحجري هامونغا ماوي', 'نوافير هوفو المائية في تونغاتابو', 'كهف آنا هولو', 'أرخبيل هاباي الهادئ'],
    en: ['Vava’u Islands Whale Swimming', 'Ha’amonga ’a Maui Trilithon', 'Mapu’a ’a Vaea Blowholes', 'Anahulu Cave', 'Ha’apai Coral Atolls'],
  },
  tv: {
    ar: ['منطقة فونافوتي المحمية البحرية', 'شواطئ نانوميا ونوكوفيتاو', 'ممر الفضاء البحري في فونافالا', 'الحرف والرقصات التراثية في مانيبا', 'نوي أتول'],
    en: ['Funafuti Conservation Area', 'Fongafale Lagoon Waterfront', 'Nanumea & Nukufetau Atolls', 'Women’s Handicraft Centre', 'Nui Atoll'],
  },
  vu: {
    ar: ['بركان ماونت ياسور النشط في جزيرة تانا', 'الثقوب الزرقاء الطبيعية في إسبيريتو سانتو', 'شاطئ شامبين باي', 'شلالات ميلي كاسكيدز في إيفاتي', 'الغوص في حطام كوليدج التاريخي'],
    en: ['Mount Yasur Active Volcano (Tanna)', 'Nanda & Riri Blue Holes (Santo)', 'Champagne Beach', 'Mele Cascades (Port Vila)', 'SS President Coolidge Wreck'],
  },
};

export function getCountryTouristPlaces(country: CountryRecord): CountryTourismEntry {
  const exact = COUNTRY_TOURISM_DATA[country.iso2];
  if (exact) return exact;

  // Fallback for dependent/island territories using local capital & natural geography
  return {
    ar: [
      `العاصمة والواجهة البحرية في ${country.capitalLocalized.ar}`,
      `الشواطئ والمحميات الطبيعية في ${country.names.ar}`,
      `المعالم التراثية والثقافية في ${country.names.ar}`,
    ],
    en: [
      `${country.capital} Waterfront & Historic Quarter`,
      `Coastal Reserves & Beaches of ${country.name}`,
      `Cultural Landmarks of ${country.name}`,
    ],
  };
}
