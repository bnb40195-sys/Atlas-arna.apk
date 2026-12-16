import { CountryGovernanceInfo, CountryMinister, CountryRecord } from '../types/atlas';

type CompactGovTuple = [
  headOfStateAr: string,
  headOfStateEn: string,
  headTitleAr: string,
  headTitleEn: string,
  headOfGovAr: string,
  headOfGovEn: string,
  ministers?: CountryMinister[],
];

const COMPACT_196_GOVERNANCE: Record<string, CompactGovTuple> = {
  // ===== 1. Arab World & Middle East (23) =====
  ps: [
    'محمود عباس', 'Mahmoud Abbas',
    'رئيس دولة فلسطين', 'President of Palestine',
    'محمد مصطفى (رئيس مجلس الوزراء)', 'Mohammad Mustafa (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية والمغتربين', roleEn: 'Minister of Foreign Affairs', nameAr: 'محمد مصطفى', nameEn: 'Mohammad Mustafa' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'زياد هب الريح', nameEn: 'Ziad Hab Al-Reeh' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'عمر البيطار', nameEn: 'Omar Al-Bitar' },
      { roleAr: 'وزير السياحة والآثار', roleEn: 'Minister of Tourism & Antiquities', nameAr: 'هاني الحايك', nameEn: 'Hani Al-Hayek' },
    ],
  ],
  sa: [
    'الملك سلمان بن عبدالعزيز آل سعود', 'King Salman bin Abdulaziz Al Saud',
    'خادم الحرمين الشريفين / ملك المملكة', 'King of Saudi Arabia',
    'الأمير محمد بن سلمان آل سعود (ولي العهد ورئيس مجلس الوزراء)', 'Crown Prince Mohammed bin Salman (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'الأمير فيصل بن فرحان آل سعود', nameEn: 'Prince Faisal bin Farhan Al Saud' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'الأمير خالد بن سلمان آل سعود', nameEn: 'Prince Khalid bin Salman Al Saud' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'الأمير عبدالعزيز بن سعود آل سعود', nameEn: 'Prince Abdulaziz bin Saud Al Saud' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'محمد الجدعان', nameEn: 'Mohammed Al-Jadaan' },
      { roleAr: 'وزير الطاقة', roleEn: 'Minister of Energy', nameAr: 'الأمير عبدالعزيز بن سلمان آل سعود', nameEn: 'Prince Abdulaziz bin Salman Al Saud' },
    ],
  ],
  ae: [
    'الشيخ محمد بن زايد آل نهيان', 'Sheikh Mohamed bin Zayed Al Nahyan',
    'رئيس دولة الإمارات العربية المتحدة', 'President of the UAE',
    'الشيخ محمد بن راشد آل مكتوم (نائب الرئيس ورئيس مجلس الوزراء)', 'Sheikh Mohammed bin Rashid Al Maktoum (Prime Minister)',
    [
      { roleAr: 'نائب رئيس الوزراء ووزير الخارجية', roleEn: 'Deputy PM & Foreign Minister', nameAr: 'الشيخ عبدالله بن زايد آل نهيان', nameEn: 'Sheikh Abdullah bin Zayed Al Nahyan' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'الشيخ سيف بن زايد آل نهيان', nameEn: 'Sheikh Saif bin Zayed Al Nahyan' },
      { roleAr: 'وزير الدولة لشؤون الدفاع', roleEn: 'Minister of State for Defense', nameAr: 'محمد بن مبارك المزروعي', nameEn: 'Mohammed bin Mubarak Al Mazrouei' },
      { roleAr: 'وزير الطاقة والبنية التحتية', roleEn: 'Minister of Energy', nameAr: 'سهيل المزروعي', nameEn: 'Suhail Al Mazrouei' },
    ],
  ],
  eg: [
    'عبد الفتاح السيسي', 'Abdel Fattah el-Sisi',
    'رئيس جمهورية مصر العربية', 'President of Egypt',
    'مصطفى مدبولي (رئيس مجلس الوزراء)', 'Mostafa Madbouly (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية والهجرة', roleEn: 'Minister of Foreign Affairs', nameAr: 'بدر عبد العاطي', nameEn: 'Badr Abdelatty' },
      { roleAr: 'وزير الدفاع والإنتاج الحربي', roleEn: 'Minister of Defense', nameAr: 'الفريق أول عبد المجيد صقر', nameEn: 'Gen. Abdel Mageed Saqr' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'أحمد كجوك', nameEn: 'Ahmed Kouchouk' },
      { roleAr: 'وزير السياحة والآثار', roleEn: 'Minister of Tourism & Antiquities', nameAr: 'شريف فتحي', nameEn: 'Sherif Fathy' },
    ],
  ],
  jo: [
    'الملك عبدالله الثاني بن الحسين', 'King Abdullah II',
    'ملك المملكة الأردنية الهاشمية', 'King of Jordan',
    'جعفر حسان (رئيس الوزراء ووزير الدفاع)', 'Jafar Hassan (Prime Minister & Defense)',
    [
      { roleAr: 'نائب رئيس الوزراء ووزير الخارجية', roleEn: 'Deputy PM & Foreign Minister', nameAr: 'أيمن الصفدي', nameEn: 'Ayman Safadi' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'مازن الفراية', nameEn: 'Mazen Al-Faraya' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'عبدالحكيم الشبلي', nameEn: 'Abdel Hakim Al-Shibli' },
    ],
  ],
  kw: [
    'الشيخ مشعل الأحمد الجابر الصباح', 'Sheikh Mishal Al-Ahmad Al-Jaber Al-Sabah',
    'أمير دولة الكويت', 'Emir of Kuwait',
    'الشيخ أحمد عبدالله الأحمد الصباح (رئيس مجلس الوزراء)', 'Sheikh Ahmad Abdullah Al-Ahmad Al-Sabah (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'عبدالله علي اليحيا', nameEn: 'Abdullah Ali Al-Yahya' },
      { roleAr: 'وزير الدفاع والداخلية', roleEn: 'Minister of Defense & Interior', nameAr: 'الشيخ فهد يوسف الصباح', nameEn: 'Sheikh Fahad Yusuf Al-Sabah' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'نورة الفصام', nameEn: 'Noura Al-Fassam' },
    ],
  ],
  qa: [
    'الشيخ تميم بن حمد آل ثاني', 'Sheikh Tamim bin Hamad Al Thani',
    'أمير دولة قطر', 'Emir of Qatar',
    'الشيخ محمد بن عبدالرحمن آل ثاني (رئيس مجلس الوزراء ووزير الخارجية)', 'Sheikh Mohammed bin Abdulrahman Al Thani (PM & Foreign Minister)',
    [
      { roleAr: 'نائب رئيس الوزراء ووزير الدفاع', roleEn: 'Deputy PM & Defense Minister', nameAr: 'الشيخ سعود بن عبدالرحمن آل ثاني', nameEn: 'Sheikh Saoud bin Abdulrahman Al Thani' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'الشيخ خليفة بن حمد آل ثاني', nameEn: 'Sheikh Khalifa bin Hamad Al Thani' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'علي بن أحمد الكواري', nameEn: 'Ali bin Ahmed Al Kuwari' },
    ],
  ],
  bh: [
    'الملك حمد بن عيسى آل خليفة', 'King Hamad bin Isa Al Khalifa',
    'ملك مملكة البحرين', 'King of Bahrain',
    'الأمير سلمان بن حمد آل خليفة (ولي العهد ورئيس مجلس الوزراء)', 'Crown Prince Salman bin Hamad Al Khalifa (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'عبداللطيف بن راشد الزياني', nameEn: 'Abdullatif bin Rashid Al Zayani' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'الشيخ راشد بن عبدالله آل خليفة', nameEn: 'Sheikh Rashid bin Abdullah Al Khalifa' },
      { roleAr: 'وزير المالية والاقتصاد', roleEn: 'Minister of Finance', nameAr: 'الشيخ سلمان بن خليفة آل خليفة', nameEn: 'Sheikh Salman bin Khalifa Al Khalifa' },
    ],
  ],
  om: [
    'السلطان هيثم بن طارق آل سعيد', 'Sultan Haitham bin Tariq',
    'سلطان عُمان ورئيس مجلس الوزراء', 'Sultan & Prime Minister of Oman',
    'السلطان هيثم بن طارق (رئيس مجلس الوزراء)', 'Sultan Haitham bin Tariq (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'بدر بن حمد البوسعيدي', nameEn: 'Badr Albusaidi' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'حمود بن فيصل البوسعيدي', nameEn: 'Hamoud bin Faisal Al Busaidi' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'سلطان بن سالم الحبسي', nameEn: 'Sultan bin Salim Al Habsi' },
      { roleAr: 'نائب رئيس الوزراء لشؤون الدفاع', roleEn: 'Deputy PM for Defense', nameAr: 'شهاب بن طارق آل سعيد', nameEn: 'Shihab bin Tariq Al Said' },
    ],
  ],
  ye: [
    'رشاد محمد العليمي', 'Rashad al-Alimi',
    'رئيس مجلس القيادة الرئاسي', 'Chairman of Presidential Leadership Council',
    'أحمد عوض بن مبارك (رئيس مجلس الوزراء)', 'Ahmad Awad bin Mubarak (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'شائع الزنداني', nameEn: 'Shaya al-Zindani' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'الفريق محسن الداعري', nameEn: 'Lt. Gen. Mohsen al-Daeri' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'سالم بن بريك', nameEn: 'Salem bin Breik' },
    ],
  ],
  iq: [
    'عبد اللطيف رشيد', 'Abdul Latif Rashid',
    'رئيس جمهورية العراق', 'President of Iraq',
    'محمد شياع السوداني (رئيس مجلس الوزراء)', 'Mohammed Shia’ al-Sudani (Prime Minister)',
    [
      { roleAr: 'نائب رئيس الوزراء ووزير الخارجية', roleEn: 'Deputy PM & Foreign Minister', nameAr: 'فؤاد حسين', nameEn: 'Fuad Hussein' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'ثابت العباسي', nameEn: 'Thabit al-Abbasi' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'عبد الأمير الشمري', nameEn: 'Abdul Amir al-Shammari' },
      { roleAr: 'وزير النفط', roleEn: 'Minister of Oil', nameAr: 'حيان عبدالغني', nameEn: 'Hayan Abdul Ghani' },
    ],
  ],
  sy: [
    'أحمد الشرع', 'Ahmed al-Sharaa',
    'رئيس المرحلة الانتقالية للجمهورية العربية السورية', 'Transitional President of Syria',
    'حكومة تصريف الأعمال / الانتقالية السورية', 'Syrian Transitional Cabinet',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'أسعد الشيباني', nameEn: 'Asaad al-Shaibani' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'مرهف أبو قصرة', nameEn: 'Murhaf Abu Qasra' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'أنس خطاب', nameEn: 'Anas Khattab' },
    ],
  ],
  lb: [
    'جوزيف عون', 'Joseph Aoun',
    'رئيس الجمهورية اللبنانية', 'President of Lebanon',
    'نواف سلام (رئيس مجلس الوزراء)', 'Nawaf Salam (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية والمغتربين', roleEn: 'Minister of Foreign Affairs', nameAr: 'يوسف رجي', nameEn: 'Youssef Rajji' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'ياسين جابر', nameEn: 'Yassine Jaber' },
      { roleAr: 'وزير الدفاع الوطني', roleEn: 'Minister of Defense', nameAr: 'ميشال منسى', nameEn: 'Michel Menassa' },
    ],
  ],
  ma: [
    'الملك محمد السادس', 'King Mohammed VI',
    'ملك المملكة المغربية', 'King of Morocco',
    'عزيز أخنوش (رئيس الحكومة)', 'Aziz Akhannouch (Head of Government)',
    [
      { roleAr: 'وزير الشؤون الخارجية والتعاون', roleEn: 'Minister of Foreign Affairs', nameAr: 'ناصر بوريطة', nameEn: 'Nasser Bourita' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'عبد الوافي لفتيت', nameEn: 'Abdelouafi Laftit' },
      { roleAr: 'وزيرة الاقتصاد والمالية', roleEn: 'Minister of Economy & Finance', nameAr: 'نادية فتاح العلوي', nameEn: 'Nadia Fettah Alaoui' },
      { roleAr: 'وزير الأوقاف والشؤون الإسلامية', roleEn: 'Minister of Islamic Affairs', nameAr: 'أحمد التوفيق', nameEn: 'Ahmed Toufiq' },
    ],
  ],
  dz: [
    'عبد المجيد تبون', 'Abdelmadjid Tebboune',
    'رئيس الجمهورية الجزائرية', 'President of Algeria',
    'نذير العرباوي (الوزير الأول)', 'Nadir Larbaoui (Prime Minister)',
    [
      { roleAr: 'وزير الشؤون الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'أحمد عطاف', nameEn: 'Ahmed Attaf' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'إبراهيم مراد', nameEn: 'Brahim Merad' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'لعزيز فايد', nameEn: 'Laaziz Faid' },
      { roleAr: 'وزير الطاقة والمناجم', roleEn: 'Minister of Energy', nameAr: 'محمد عرقاب', nameEn: 'Mohamed Arkab' },
    ],
  ],
  tn: [
    'قيس سعيد', 'Kais Saied',
    'رئيس الجمهورية التونسية', 'President of Tunisia',
    'كمال المدوري (رئيس الحكومة)', 'Kamel Maddouri (Prime Minister)',
    [
      { roleAr: 'وزير الشؤون الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'محمد علي النفطي', nameEn: 'Mohamed Ali Nafti' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'خالد النوري', nameEn: 'Khaled Nouri' },
      { roleAr: 'وزير الدفاع الوطني', roleEn: 'Minister of Defense', nameAr: 'خالد السهيلي', nameEn: 'Khaled Sehili' },
    ],
  ],
  ly: [
    'محمد المنفي', 'Mohamed al-Menfi',
    'رئيس المجلس الرئاسي', 'Chairman of Presidential Council',
    'عبد الحميد الدبيبة (رئيس حكومة الوحدة الوطنية)', 'Abdul Hamid Dbeibeh (Prime Minister)',
    [
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'عماد الطرابلسي', nameEn: 'Imad Trabelsi' },
      { roleAr: 'وزير النفط والغاز', roleEn: 'Minister of Oil & Gas', nameAr: 'خليفة عبد الصادق', nameEn: 'Khalifa Abdulsadek' },
      { roleAr: 'وزير الاقتصاد والتجارة', roleEn: 'Minister of Economy', nameAr: 'محمد الحويج', nameEn: 'Mohamed al-Huweij' },
    ],
  ],
  sd: [
    'الفريق أول عبد الفتاح البرهان', 'Gen. Abdel Fattah al-Burhan',
    'رئيس مجلس السيادة الانتقالي', 'Chairman of Transitional Sovereignty Council',
    'مجلس الوزراء الانتقالي في السودان', 'Transitional Council of Ministers',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'علي يوسف الشريف', nameEn: 'Ali Youssef al-Sharif' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'جبريل إبراهيم', nameEn: 'Gibril Ibrahim' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'يس إبراهيم يس', nameEn: 'Yassin Ibrahim' },
    ],
  ],
  mr: [
    'محمد ولد الشيخ الغزواني', 'Mohamed Ould Ghazouani',
    'رئيس الجمهورية الإسلامية الموريتانية', 'President of Mauritania',
    'المختار ولد أجاي (الوزير الأول)', 'Mokhtar Ould Djay (Prime Minister)',
    [
      { roleAr: 'وزير الشؤون الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'محمد سالم ولد مرزوك', nameEn: 'Mohamed Salem Ould Merzoug' },
      { roleAr: 'وزير الداخلية', roleEn: 'Minister of Interior', nameAr: 'محمد أحمد ولد محمد الأمين', nameEn: 'Mohamed Ahmed Ould Mohamed Lemine' },
      { roleAr: 'وزير الاقتصاد والمالية', roleEn: 'Minister of Finance', nameAr: 'سيدي أحمد ولد أبوه', nameEn: 'Sid’Ahmed Ould Bouh' },
    ],
  ],
  eh: [
    'الإدارة المحلية والإقليمية في العيون / القيادة الصحراوية', 'Regional Administration & Sahrawi Leadership',
    'الإدارة الإقليمية', 'Regional Governance',
    'المجالس المنتخبة والولاية الإقليمية', 'Regional Council & Executive',
  ],
  so: [
    'حسن شيخ محمود', 'Hassan Sheikh Mohamud',
    'رئيس جمهورية الصومال الفيدرالية', 'President of Somalia',
    'حمزة عبدي بري (رئيس الوزراء)', 'Hamza Abdi Barre (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'أحمد معلم فقي', nameEn: 'Ahmed Moallim Fiqi' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'عبدالقادر محمد نور', nameEn: 'Abdulkadir Mohamed Nur' },
    ],
  ],
  dj: [
    'إسماعيل عمر جيله', 'Ismaïl Omar Guelleh',
    'رئيس جمهورية جيبوتي', 'President of Djibouti',
    'عبد القادر كامل محمد (رئيس الوزراء)', 'Abdoulkader Kamil Mohamed (Prime Minister)',
    [
      { roleAr: 'وزير الشؤون الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'محمود علي يوسف', nameEn: 'Mahamoud Ali Youssouf' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'إلياس موسى دواله', nameEn: 'Ilyas Moussa Dawaleh' },
    ],
  ],
  km: [
    'غزالي عثماني', 'Azali Assoumani',
    'رئيس جمهورية جزر القمر', 'President of the Comoros',
    'غزالي عثماني (رئيس الدولة والحكومة)', 'Azali Assoumani (Head of State & Gov)',
  ],

  // ===== 2. Rest of Asia (35) =====
  af: ['هبة الله آخند زاده', 'Hibatullah Akhundzada', 'القيادة العليا', 'Supreme Leader', 'محمد حسن آخند (رئيس الوزراء المكلف)', 'Hasan Akhund (Acting PM)'],
  am: ['فاهاغن خاتشاتوريان', 'Vahagn Khachaturyan', 'رئيس أرمينيا', 'President of Armenia', 'نيكول باشينيان (رئيس الوزراء)', 'Nikol Pashinyan (Prime Minister)'],
  az: ['إلهام علييف', 'Ilham Aliyev', 'رئيس أذربيجان', 'President of Azerbaijan', 'علي أسدوف (رئيس الوزراء)', 'Ali Asadov (Prime Minister)'],
  bd: ['محمد شهاب الدين', 'Mohammed Shahabuddin', 'رئيس بنغلاديش', 'President of Bangladesh', 'محمد يونس / القيادة التنفيذية المنتخبة', 'Muhammad Yunus / Executive Cabinet'],
  bt: ['الملك جيغمي خيسار نامغيل وانغشوك', 'King Jigme Khesar Namgyel Wangchuck', 'ملك بوتان', 'King of Bhutan', 'تشيرينغ توبغاي (رئيس الوزراء)', 'Tshering Tobgay (Prime Minister)'],
  bn: ['السلطان حسن البلقية', 'Sultan Hassanal Bolkiah', 'سلطان بروناي', 'Sultan of Brunei', 'السلطان حسن البلقية (رئيس الوزراء)', 'Sultan Hassanal Bolkiah (Prime Minister)'],
  kh: ['الملك نورودوم سيهاموني', 'King Norodom Sihamoni', 'ملك كمبوديا', 'King of Cambodia', 'هون مانيت (رئيس الوزراء)', 'Hun Manet (Prime Minister)'],
  cn: [
    'شي جين بينغ', 'Xi Jinping',
    'رئيس جمهورية الصين الشعبية', 'President of China',
    'لي تشيانغ (رئيس مجلس الدولة)', 'Li Qiang (Premier)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Foreign Minister', nameAr: 'وانغ يي', nameEn: 'Wang Yi' },
      { roleAr: 'وزير الدفاع', roleEn: 'Defense Minister', nameAr: 'دونغ جون', nameEn: 'Dong Jun' },
      { roleAr: 'وزير المالية', roleEn: 'Finance Minister', nameAr: 'لان فوان', nameEn: 'Lan Fo’an' },
    ],
  ],
  cy: ['نيكوس خريستودوليديس', 'Nikos Christodoulides', 'رئيس قبرص', 'President of Cyprus', 'نيكوس خريستودوليديس', 'Nikos Christodoulides'],
  ge: ['ميخائيل كافيلاشفيلي / القيادة الدستورية', 'Mikheil Kavelashvili', 'رئيس جورجيا', 'President of Georgia', 'إيراكلي كوباخيدزه (رئيس الوزراء)', 'Irakli Kobakhidze (Prime Minister)'],
  in: [
    'دروبادي مورمو', 'Droupadi Murmu',
    'رئيسة جمهورية الهند', 'President of India',
    'ناريندرا مودي (رئيس الوزراء)', 'Narendra Modi (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'External Affairs Minister', nameAr: 'س. جايشانكار', nameEn: 'S. Jaishankar' },
      { roleAr: 'وزير الدفاع', roleEn: 'Defense Minister', nameAr: 'راجناث سينغ', nameEn: 'Rajnath Singh' },
      { roleAr: 'وزيرة المالية', roleEn: 'Finance Minister', nameAr: 'نيرمالا سيثارامان', nameEn: 'Nirmala Sitharaman' },
    ],
  ],
  id: ['برابوو سوبيانتو', 'Prabowo Subianto', 'رئيس إندونيسيا', 'President of Indonesia', 'برابوو سوبيانتو', 'Prabowo Subianto'],
  ir: [
    'المرشد الأعلى / القيادة العليا في إيران', 'Supreme Leadership of Iran',
    'القيادة العليا ورئاسة الجمهورية', 'Supreme Leader & President',
    'مسعود بزشكيان (رئيس الجمهورية)', 'Masoud Pezeshkian (President)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Foreign Minister', nameAr: 'عباس عراقجي', nameEn: 'Abbas Araghchi' },
      { roleAr: 'وزير الدفاع', roleEn: 'Defense Minister', nameAr: 'عزيز نصير زاده', nameEn: 'Aziz Nasirzadeh' },
    ],
  ],
  jp: ['الإمبراطور ناروهيتو', 'Emperor Naruhito', 'إمبراطور اليابان', 'Emperor of Japan', 'رئيس وزراء اليابان (الحكومة البرلمانية)', 'Prime Minister of Japan'],
  kz: ['قاسم جومارت توكاييف', 'Kassym-Jomart Tokayev', 'رئيس كازاخستان', 'President of Kazakhstan', 'أولجاس بيكتينوف (رئيس الوزراء)', 'Olzhas Bektenov (Prime Minister)'],
  kg: ['صدر جاباروف', 'Sadyr Japarov', 'رئيس قيرغيزستان', 'President of Kyrgyzstan', 'عادلبيك قاسم علييف (رئيس الوزراء)', 'Adylbek Kasymaliev (Prime Minister)'],
  la: ['ثونغلون سيسوليث', 'Thongloun Sisoulith', 'رئيس لاوس', 'President of Laos', 'سونيكساي سيفاندون (رئيس الوزراء)', 'Sonexay Siphandone (Prime Minister)'],
  my: ['السلطان إبراهيم إسماعيل', 'Sultan Ibrahim Iskandar', 'ملك ماليزيا', 'King of Malaysia', 'أنور إبراهيم (رئيس الوزراء)', 'Anwar Ibrahim (Prime Minister)'],
  mv: ['محمد معز', 'Mohamed Muizzu', 'رئيس المالديف', 'President of Maldives', 'محمد معز', 'Mohamed Muizzu'],
  mn: ['أوخناغين خوريلسوخ', 'Ukhnaagiin Khürelsükh', 'رئيس منغوليا', 'President of Mongolia', 'لويسانامسراين أويون-إردين (رئيس الوزراء)', 'Luvsannamsrain Oyun-Erdene (Prime Minister)'],
  mm: ['مجلس إدارة الدولة / الرئاسة الانتقالية', 'State Administration Council', 'القيادة العسكرية الانتقالية', 'Military Leadership', 'رئاسة مجلس الوزراء في نايبيداو', 'State Cabinet in Naypyidaw'],
  np: ['رام شاندرا بوديل', 'Ram Chandra Poudel', 'رئيس نيبال', 'President of Nepal', 'كي بي شارما أولي (رئيس الوزراء)', 'K. P. Sharma Oli (Prime Minister)'],
  kp: ['كيم جونغ أون', 'Kim Jong Un', 'رئيس شؤون الدولة', 'President of State Affairs', 'باك تاي سونغ (رئيس الوزراء)', 'Pak Thae-song (Premier)'],
  pk: ['آصف علي زرداري', 'Asif Ali Zardari', 'رئيس باكستان', 'President of Pakistan', 'شهباز شريف (رئيس الوزراء)', 'Shehbaz Sharif (Prime Minister)'],
  ph: ['فرديناند ماركوس الابن', 'Ferdinand Marcos Jr.', 'رئيس الفلبين', 'President of Philippines', 'فرديناند ماركوس الابن', 'Ferdinand Marcos Jr.'],
  sg: ['ثارمان شانموغاراتنام', 'Tharman Shanmugaratnam', 'رئيس سنغافورة', 'President of Singapore', 'لورانس وونغ (رئيس الوزراء)', 'Lawrence Wong (Prime Minister)'],
  kr: ['رئاسة جمهورية كوريا الجنوبية', 'Presidency of South Korea', 'رئيس جمهورية كوريا', 'President of South Korea', 'رئيس وزراء كوريا الجنوبية', 'Prime Minister of South Korea'],
  lk: ['أنورا كومارا ديساناياكي', 'Anura Kumara Dissanayake', 'رئيس سريلانكا', 'President of Sri Lanka', 'هاريني أماراسوريا (رئيسة الوزراء)', 'Harini Amarasuriya (Prime Minister)'],
  tj: ['إمام علي رحمن', 'Emomali Rahmon', 'رئيس طاجيكستان', 'President of Tajikistan', 'قاهر رسول زادة (رئيس الوزراء)', 'Kokhir Rasulzoda (Prime Minister)'],
  th: ['الملك ماها فاجيرالونغكورن', 'King Maha Vajiralongkorn', 'ملك تايلاند', 'King of Thailand', 'رئيس وزراء تايلاند (الحكومة الملكية)', 'Prime Minister of Thailand'],
  tl: ['خوسيه راموس هورتا', 'José Ramos-Horta', 'رئيس تيمور الشرقية', 'President of Timor-Leste', 'شانانا غوسماو (رئيس الوزراء)', 'Xanana Gusmão (Prime Minister)'],
  tr: [
    'رجب طيب أردوغان', 'Recep Tayyip Erdoğan',
    'رئيس الجمهورية التركية', 'President of Türkiye',
    'رجب طيب أردوغان (نظام رئاسي)', 'Recep Tayyip Erdoğan (Presidential)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'هاكان فيدان', nameEn: 'Hakan Fidan' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'ياشار غولر', nameEn: 'Yaşar Güler' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'محمد شيمشك', nameEn: 'Mehmet Şimşek' },
    ],
  ],
  tm: ['سردار بردي محمدوف', 'Serdar Berdimuhamedow', 'رئيس تركمانستان', 'President of Turkmenistan', 'سردار بردي محمدوف', 'Serdar Berdimuhamedow'],
  uz: ['شوكت ميرضياييف', 'Shavkat Mirziyoyev', 'رئيس أوزبكستان', 'President of Uzbekistan', 'عبدالله عريبوف (رئيس الوزراء)', 'Abdulla Aripov (Prime Minister)'],
  vn: ['لونغ كونغ', 'Lương Cường', 'رئيس فيتنام', 'President of Vietnam', 'فام مينه تشينه (رئيس الوزراء)', 'Phạm Minh Chính (Prime Minister)'],

  // ===== 3. Europe (45) =====
  al: ['باجرام بيغاج', 'Bajram Begaj', 'رئيس ألبانيا', 'President of Albania', 'إيدي راما (رئيس الوزراء)', 'Edi Rama (Prime Minister)'],
  ad: ['الأميريان المشاركان: رئيس فرنسا وأسقف أورغل', 'Co-Princes: French President & Bishop of Urgell', 'الأميران المشاركان لأندورا', 'Co-Princes of Andorra', 'كزافييه إسبوت زامورا (رئيس الحكومة)', 'Xavier Espot Zamora (Head of Government)'],
  at: ['ألكسندر فان دير بيلين', 'Alexander Van der Bellen', 'رئيس النمسا الاتحادي', 'Federal President of Austria', 'المستشار النمساوي في فيينا', 'Federal Chancellor of Austria'],
  by: ['ألكسندر لوكاشينكو', 'Alexander Lukashenko', 'رئيس بيلاروسيا', 'President of Belarus', 'رومان غولوفتشينكو (رئيس الوزراء)', 'Roman Golovchenko (Prime Minister)'],
  be: ['الملك فيليب', 'King Philippe', 'ملك بلجيكا', 'King of the Belgians', 'بارت دي ويفر (رئيس الوزراء)', 'Bart De Wever (Prime Minister)'],
  ba: ['مجلس الرئاسة الثلاثي للبوسنة والهرسك', 'Three-Member Presidency of Bosnia', 'الرئاسة الدورية الجماعية', 'Rotating Presidency', 'بوريانا كريشتو (رئيسة مجلس الوزراء)', 'Borjana Krišto (Chairwoman of Council)'],
  bg: ['رومين راديف', 'Rumen Radev', 'رئيس بلغاريا', 'President of Bulgaria', 'روزين جيليازكوف (رئيس الوزراء)', 'Rosen Zhelyazkov (Prime Minister)'],
  hr: ['زوران ميلانوفيتش', 'Zoran Milanović', 'رئيس كرواتيا', 'President of Croatia', 'أندريه بلينكوفيتش (رئيس الوزراء)', 'Andrej Plenković (Prime Minister)'],
  cz: ['بيتر بافل', 'Petr Pavel', 'رئيس التشيك', 'President of Czechia', 'رئيس وزراء التشيك في براغ', 'Prime Minister of Czechia'],
  dk: ['الملك فريدريك العاشر', 'King Frederik X', 'ملك الدنمارك', 'King of Denmark', 'ميته فريدريكسن (رئيسة الوزراء)', 'Mette Frederiksen (Prime Minister)'],
  ee: ['ألار كاريس', 'Alar Karis', 'رئيس إستونيا', 'President of Estonia', 'كريستين ميشال (رئيس الوزراء)', 'Kristen Michal (Prime Minister)'],
  fi: ['ألكسندر ستوب', 'Alexander Stubb', 'رئيس فنلندا', 'President of Finland', 'بيتيري أوربو (رئيس الوزراء)', 'Petteri Orpo (Prime Minister)'],
  fr: [
    'إيمانويل ماكرون', 'Emmanuel Macron',
    'رئيس الجمهورية الفرنسية', 'President of France',
    'رئيس وزراء فرنسا (الجمعية الوطنية)', 'Prime Minister of France',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'جان نويل بارو', nameEn: 'Jean-Noël Barrot' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Armed Forces', nameAr: 'سيباستيان ليكورنو', nameEn: 'Sébastien Lecornu' },
    ],
  ],
  de: [
    'فرانك-فالتر شتاينماير', 'Frank-Walter Steinmeier',
    'رئيس ألمانيا الاتحادي', 'President of Germany',
    'فريدريش ميرتس / المستشار الاتحادي', 'Friedrich Merz / Federal Chancellor',
  ],
  gr: ['كونستانتينوس تاسولاس / رئاسة الجمهورية', 'Konstantinos Tasoulas', 'رئيس اليونان', 'President of Greece', 'كيرياكوس ميتسوتاكيس (رئيس الوزراء)', 'Kyriakos Mitsotakis (Prime Minister)'],
  hu: ['تاماس سوليوك', 'Tamás Sulyok', 'رئيس المجر', 'President of Hungary', 'فيكتور أوربان (رئيس الوزراء)', 'Viktor Orbán (Prime Minister)'],
  is: ['هالا توماسدوتير', 'Halla Tómasdóttir', 'رئيسة آيسلندا', 'President of Iceland', 'كريسترون فروستادوتير (رئيسة الوزراء)', 'Kristrún Frostadóttir (Prime Minister)'],
  ie: ['رئيس أيرلندا في دبلن', 'President of Ireland', 'رئيس الجمهورية الأيرلندية', 'President of Ireland', 'مايكل مارتن (تيشخ / رئيس الوزراء)', 'Micheál Martin (Taoiseach)'],
  it: ['سيرجيو ماتاريلا', 'Sergio Mattarella', 'رئيس الجمهورية الإيطالية', 'President of Italy', 'جورجا ميلوني (رئيسة مجلس الوزراء)', 'Giorgia Meloni (Prime Minister)'],
  xk: ['فيوسا عثماني', 'Vjosa Osmani', 'رئيسة كوسوفو', 'President of Kosovo', 'ألبين كورتي (رئيس الوزراء)', 'Albin Kurti (Prime Minister)'],
  lv: ['إدغارس رينكيفيتش', 'Edgars Rinkēvičs', 'رئيس لاتفيا', 'President of Latvia', 'إيفيكا سيلينا (رئيسة الوزراء)', 'Evika Siliņa (Prime Minister)'],
  li: ['الأمير هانز آدم الثاني (الوصي: الأمير ألويس)', 'Prince Hans-Adam II (Regent: Alois)', 'أمير ليختنشتاين', 'Prince of Liechtenstein', 'رئيس حكومة ليختنشتاين', 'Prime Minister of Liechtenstein'],
  lt: ['غيتاناس ناوسيدا', 'Gitanas Nausėda', 'رئيس ليتوانيا', 'President of Lithuania', 'غينتاوتاس بالوكاس (رئيس الوزراء)', 'Gintautas Paluckas (Prime Minister)'],
  lu: ['الدوق الأكبر هنري / غيوم', 'Grand Duke of Luxembourg', 'الدوق الأكبر للوكسمبورغ', 'Grand Duke of Luxembourg', 'لوك فريدن (رئيس الوزراء)', 'Luc Frieden (Prime Minister)'],
  mt: ['ميريام سبيتيري ديبونو', 'Myriam Spiteri Debono', 'رئيسة مالطا', 'President of Malta', 'روبرت أبيلا (رئيس الوزراء)', 'Robert Abela (Prime Minister)'],
  md: ['مايا ساندو', 'Maia Sandu', 'رئيسة مولدوفا', 'President of Moldova', 'دورين ريتشان (رئيس الوزراء)', 'Dorin Recean (Prime Minister)'],
  mc: ['الأمير ألبير الثاني', 'Prince Albert II', 'أمير موناكو', 'Prince of Monaco', 'وزير الدولة في موناكو', 'Minister of State of Monaco'],
  me: ['ياكوف ميلاتوفيتش', 'Jakov Milatović', 'رئيس الجبل الأسود', 'President of Montenegro', 'ميلوجكو سباييتش (رئيس الوزراء)', 'Milojko Spajić (Prime Minister)'],
  nl: ['الملك فيليم ألكسندر', 'King Willem-Alexander', 'ملك هولندا', 'King of the Netherlands', 'رئيس وزراء هولندا في لاهاي', 'Prime Minister of the Netherlands'],
  mk: ['غوردانا سيليانوفسكا-دافكوفا', 'Gordana Siljanovska-Davkova', 'رئيسة مقدونيا الشمالية', 'President of North Macedonia', 'هريستيان ميكوسكي (رئيس الوزراء)', 'Hristijan Mickoski (Prime Minister)'],
  no: ['الملك هارالد الخامس', 'King Harald V', 'ملك النرويج', 'King of Norway', 'يوناس غار ستوره (رئيس الوزراء)', 'Jonas Gahr Støre (Prime Minister)'],
  pl: ['رئيس جمهورية بولندا', 'President of Poland', 'رئيس الجمهورية البولندية', 'President of Poland', 'دونالد توسك (رئيس مجلس الوزراء)', 'Donald Tusk (Prime Minister)'],
  pt: ['رئيس الجمهورية البرتغالية', 'President of Portugal', 'رئيس البرتغال', 'President of Portugal', 'لويس مونتينيغرو (رئيس الوزراء)', 'Luís Montenegro (Prime Minister)'],
  ro: ['رئيس رومانيا في بوخارست', 'President of Romania', 'رئيس جمهورية رومانيا', 'President of Romania', 'رئيس وزراء رومانيا', 'Prime Minister of Romania'],
  ru: [
    'فلاديمير بوتين', 'Vladimir Putin',
    'رئيس روسيا الاتحادية', 'President of Russia',
    'ميخائيل ميشوستين (رئيس الحكومة)', 'Mikhail Mishustin (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Minister of Foreign Affairs', nameAr: 'سيرغي لافروف', nameEn: 'Sergey Lavrov' },
      { roleAr: 'وزير الدفاع', roleEn: 'Minister of Defense', nameAr: 'أندريه بيلوسوف', nameEn: 'Andrey Belousov' },
      { roleAr: 'وزير المالية', roleEn: 'Minister of Finance', nameAr: 'أنطون سيلوانوف', nameEn: 'Anton Siluanov' },
    ],
  ],
  sm: ['الحاكمان القائدان الدوريان', 'Captains Regent of San Marino', 'الرئاسة الدورية لسان مارينو', 'Captains Regent', 'وزير الخارجية والداخلية (المجلس الأعلى)', 'Congress of State'],
  rs: ['ألكسندر فوتشيتش', 'Aleksandar Vučić', 'رئيس صربيا', 'President of Serbia', 'رئيس وزراء صربيا', 'Prime Minister of Serbia'],
  sk: ['بيتر بيليغريني', 'Peter Pellegrini', 'رئيس سلوفاكيا', 'President of Slovakia', 'روبرت فيتسو (رئيس الوزراء)', 'Robert Fico (Prime Minister)'],
  si: ['ناتاشا بيرتس موسار', 'Nataša Pirc Musar', 'رئيسة سلوفينيا', 'President of Slovenia', 'روبرت غولوب (رئيس الوزراء)', 'Robert Golob (Prime Minister)'],
  es: ['الملك فيليبي السادس', 'King Felipe VI', 'ملك إسبانيا', 'King of Spain', 'بيدرو سانشيز (رئيس الحكومة)', 'Pedro Sánchez (Prime Minister)'],
  se: ['الملك كارل السادس عشر غوستاف', 'King Carl XVI Gustaf', 'ملك السويد', 'King of Sweden', 'أولف كريسترسون (رئيس الوزراء)', 'Ulf Kristersson (Prime Minister)'],
  ch: ['المجلس الاتحادي السويسري (7 أعضاء)', 'Swiss Federal Council', 'الرئاسة الدورية السويسرية', 'Rotating Federal President', 'المجلس الاتحادي السويسري', 'Swiss Federal Council'],
  ua: ['فولوديمير زيلينسكي', 'Volodymyr Zelenskyy', 'رئيس أوكرانيا', 'President of Ukraine', 'رئيس وزراء أوكرانيا', 'Prime Minister of Ukraine'],
  gb: [
    'الملك تشارلز الثالث', 'King Charles III',
    'ملك المملكة المتحدة', 'King of the United Kingdom',
    'كير ستارمر (رئيس الوزراء)', 'Keir Starmer (Prime Minister)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Foreign Secretary', nameAr: 'ديفيد لامي', nameEn: 'David Lammy' },
      { roleAr: 'وزير الدفاع', roleEn: 'Defense Secretary', nameAr: 'جون هيلي', nameEn: 'John Healey' },
      { roleAr: 'وزيرة الخزانة', roleEn: 'Chancellor', nameAr: 'راشيل ريفز', nameEn: 'Rachel Reeves' },
    ],
  ],
  va: ['البابا (رأس الكنيسة الكاثوليكية ومدينة الفاتيكان)', 'The Pope (Sovereign of Vatican City)', 'رأس دولة مدينة الفاتيكان', 'Sovereign of Vatican City', 'حاكم دولة مدينة الفاتيكان وأمانة السر', 'Governorate & Secretariat of State'],

  // ===== 4. Africa (44) =====
  ao: ['جواو لورينسو', 'João Lourenço', 'رئيس أنغولا', 'President of Angola', 'جواو لورينسو', 'João Lourenço'],
  bj: ['باتريس تالون / رئيس بنين', 'Patrice Talon / President of Benin', 'رئيس جمهورية بنين', 'President of Benin', 'مجلس الوزراء في بورتو نوفو', 'Executive Cabinet'],
  bw: ['دوما بوكو', 'Duma Boko', 'رئيس بوتسوانا', 'President of Botswana', 'دوما بوكو', 'Duma Boko'],
  bf: ['إبراهيم تراوري', 'Ibrahim Traoré', 'الرئيس الانتقالي لبوركينا فاسو', 'Transitional President', 'جان إيمانويل ويدراوغو (رئيس الوزراء)', 'Jean Emmanuel Ouédraogo (Prime Minister)'],
  bi: ['إيفاريست ندايشيمي', 'Évariste Ndayishimiye', 'رئيس بوروندي', 'President of Burundi', 'جيرفي نديراكوبوكا (رئيس الوزراء)', 'Gervais Ndirakobuca (Prime Minister)'],
  cv: ['خوسيه ماريا نيفيس', 'José Maria Neves', 'رئيس الرأس الأخضر', 'President of Cabo Verde', 'أوليسيس كوريا إي سيلفا (رئيس الوزراء)', 'Ulisses Correia e Silva (Prime Minister)'],
  cm: ['بول بيا / رئاسة الكاميرون', 'Paul Biya / Presidency of Cameroon', 'رئيس الكاميرون', 'President of Cameroon', 'جوزيف ديون نغوتي (رئيس الوزراء)', 'Joseph Dion Ngute (Prime Minister)'],
  cf: ['فوستان أركانج تواديرا', 'Faustin-Archange Touadéra', 'رئيس أفريقيا الوسطى', 'President of CAR', 'فيليكس مولوا (رئيس الوزراء)', 'Félix Moloua (Prime Minister)'],
  td: ['محمد إدريس ديبي إتنو', 'Mahamat Idriss Déby', 'رئيس جمهورية تشاد', 'President of Chad', 'ألاماي هالينا (رئيس الوزراء)', 'Allamaye Halina (Prime Minister)'],
  cg: ['ديني ساسو نغيسو', 'Denis Sassou Nguesso', 'رئيس جمهورية الكونغو', 'President of Congo', 'أناتول كولينيه ماكوسو (رئيس الوزراء)', 'Anatole Collinet Makosso (Prime Minister)'],
  cd: ['فيليكس تشيسكيدي', 'Félix Tshisekedi', 'رئيس الكونغو الديمقراطية', 'President of DR Congo', 'جوديث سومينوا تولوكا (رئيسة الوزراء)', 'Judith Suminwa Tuluka (Prime Minister)'],
  ci: ['الحسن واتارا / رئاسة ساحل العاج', 'Alassane Ouattara / Presidency', 'رئيس ساحل العاج', 'President of Côte d’Ivoire', 'روبرت بوغريه مامبي (رئيس الوزراء)', 'Robert Beugré Mambé (Prime Minister)'],
  gq: ['تيودورو أوبيانغ نغويما', 'Teodoro Obiang Nguema', 'رئيس غينيا الاستوائية', 'President of Equatorial Guinea', 'مانويل أوسا نسوي نسوا (رئيس الوزراء)', 'Manuel Osa Nsue Nsua (Prime Minister)'],
  er: ['أسياس أفورقي', 'Isaias Afwerki', 'رئيس إريتريا', 'President of Eritrea', 'أسياس أفورقي', 'Isaias Afwerki'],
  sz: ['الملك مسواتي الثالث', 'King Mswati III', 'ملك إسواتيني', 'King of Eswatini', 'راسل دلاميني (رئيس الوزراء)', 'Russell Dlamini (Prime Minister)'],
  et: ['تايي أتسكي سيلاسي', 'Taye Atske Selassie', 'رئيس إثيوبيا', 'President of Ethiopia', 'آبي أحمد (رئيس الوزراء)', 'Abiy Ahmed (Prime Minister)'],
  ga: ['بريس أوليغي نغويما', 'Brice Oligui Nguema', 'رئيس الغابون', 'President of Gabon', 'رئيس الحكومة في ليبرفيل', 'Prime Minister of Gabon'],
  gm: ['آداما بارو', 'Adama Barrow', 'رئيس غامبيا', 'President of The Gambia', 'آداما بارو', 'Adama Barrow'],
  gh: ['جون دراماني ماهاما', 'John Dramani Mahama', 'رئيس غانا', 'President of Ghana', 'جون دراماني ماهاما', 'John Dramani Mahama'],
  gn: ['مامادي دومبويا', 'Mamady Doumbouya', 'رئيس غينيا', 'President of Guinea', 'باه أوري (رئيس الوزراء)', 'Bah Oury (Prime Minister)'],
  gw: ['عمر سيسوكو إمبالو / رئاسة غينيا بيساو', 'Umaro Sissoco Embaló', 'رئيس غينيا بيساو', 'President of Guinea-Bissau', 'روي دوارتي دي باروس (رئيس الوزراء)', 'Rui Duarte de Barros (Prime Minister)'],
  ke: ['ويليام روتو', 'William Ruto', 'رئيس كينيا', 'President of Kenya', 'موساليا مودافادي (رئيس مجلس الوزراء)', 'Musalia Mudavadi (Prime Cabinet Secretary)'],
  ls: ['الملك ليتسي الثالث', 'King Letsie III', 'ملك ليسوتو', 'King of Lesotho', 'سام ماتيكاني (رئيس الوزراء)', 'Sam Matekane (Prime Minister)'],
  lr: ['جوزيف بواكاي', 'Joseph Boakai', 'رئيس ليبيريا', 'President of Liberia', 'جوزيف بواكاي', 'Joseph Boakai'],
  mg: ['أندري راجولينا', 'Andry Rajoelina', 'رئيس مدغشقر', 'President of Madagascar', 'كريستيان نتساي (رئيس الوزراء)', 'Christian Ntsay (Prime Minister)'],
  mw: ['رئيس جمهورية ملاوي', 'President of Malawi', 'رئيس ملاوي', 'President of Malawi', 'مجلس الوزراء في ليلونغوي', 'Cabinet of Malawi'],
  ml: ['أسيمي غويتا', 'Assimi Goïta', 'رئيس مالي', 'President of Mali', 'عبدالله مايغا (رئيس الوزراء)', 'Abdoulaye Maïga (Prime Minister)'],
  mu: ['دارام غوكول', 'Dharam Gokhool', 'رئيس موريشيوس', 'President of Mauritius', 'نافين رامغولام (رئيس الوزراء)', 'Navin Ramgoolam (Prime Minister)'],
  mz: ['دانيال تشابو', 'Daniel Chapo', 'رئيس موزمبيق', 'President of Mozambique', 'رئيس وزراء موزمبيق', 'Prime Minister of Mozambique'],
  na: ['نيتومبو ناندي-ندايتواه', 'Netumbo Nandi-Ndaitwah', 'رئيسة ناميبيا', 'President of Namibia', 'رئيس وزراء ناميبيا', 'Prime Minister of Namibia'],
  ne: ['عبد الرحمن تشياني', 'Abdourahamane Tchiani', 'رئيس المجلس الوطني في النيجر', 'Head of State of Niger', 'علي الأمين زين (رئيس الوزراء)', 'Ali Lamine Zeine (Prime Minister)'],
  ng: ['بولا أحمد تينوبو', 'Bola Ahmed Tinubu', 'رئيس نيجيريا', 'President of Nigeria', 'بولا أحمد تينوبو', 'Bola Ahmed Tinubu'],
  rw: ['بول كاغامي', 'Paul Kagame', 'رئيس رواندا', 'President of Rwanda', 'إدوار نجيرينتي (رئيس الوزراء)', 'Édouard Ngirente (Prime Minister)'],
  st: ['كارلوس فيلا نوفا', 'Carlos Vila Nova', 'رئيس ساو تومي وبرينسيب', 'President of São Tomé', 'رئيس وزراء ساو تومي', 'Prime Minister of São Tomé'],
  sn: ['باسيرو ديوماي فاي', 'Bassirou Diomaye Faye', 'رئيس السنغال', 'President of Senegal', 'عثمان سونكو (الوزير الأول)', 'Ousmane Sonko (Prime Minister)'],
  sc: ['رئيس جمهورية سيشل', 'President of Seychelles', 'رئيس سيشل', 'President of Seychelles', 'مجلس الوزراء في فيكتوريا', 'Cabinet of Seychelles'],
  sl: ['جوليوس مادا بيو', 'Julius Maada Bio', 'رئيس سيراليون', 'President of Sierra Leone', 'ديفيد موينينا سينغيه (رئيس الوزراء)', 'David Moinina Sengeh (Chief Minister)'],
  za: ['سيريل رامافوزا', 'Cyril Ramaphosa', 'رئيس جنوب أفريقيا', 'President of South Africa', 'سيريل رامافوزا (حكومة الوحدة)', 'Cyril Ramaphosa'],
  ss: ['سلفا كير ميارديت', 'Salva Kiir Mayardit', 'رئيس جنوب السودان', 'President of South Sudan', 'سلفا كير ميارديت', 'Salva Kiir Mayardit'],
  tz: ['سامية صولوحو حسن', 'Samia Suluhu Hassan', 'رئيسة تنزانيا', 'President of Tanzania', 'قاسم ماجاليوا (رئيس الوزراء)', 'Kassim Majaliwa (Prime Minister)'],
  tg: ['جان لوسيان سافي دي توفي / القيادة الدستورية', 'Presidency of Togo', 'رئيس توغو', 'President of Togo', 'مجلس الوزراء في لومي', 'Cabinet of Togo'],
  ug: ['رئيس جمهورية أوغندا', 'President of Uganda', 'رئيس أوغندا', 'President of Uganda', 'روبيناه نابنجا (رئيسة الوزراء)', 'Robinah Nabbanja (Prime Minister)'],
  zm: ['هاكايندي هيشيليما', 'Hakainde Hichilema', 'رئيس زامبيا', 'President of Zambia', 'هاكايندي هيشيليما', 'Hakainde Hichilema'],
  zw: ['إمرسون منانغاغوا', 'Emmerson Mnangagwa', 'رئيس زيمبابوي', 'President of Zimbabwe', 'إمرسون منانغاغوا', 'Emmerson Mnangagwa'],

  // ===== 5. North, Central America & Caribbean (23) =====
  ag: ['الملك تشارلز الثالث (الحاكم العام: رودني ويليامز)', 'King Charles III (Gov. Gen: Rodney Williams)', 'ملك أنتيغوا وباربودا', 'Monarch of Antigua & Barbuda', 'غاستون براون (رئيس الوزراء)', 'Gaston Browne (Prime Minister)'],
  bs: ['الملك تشارلز الثالث (الحاكمة العامة: سينثيا برات)', 'King Charles III (Gov. Gen: Cynthia Pratt)', 'ملك البهاما', 'Monarch of Bahamas', 'فيليب ديفيس (رئيس الوزراء)', 'Philip Davis (Prime Minister)'],
  bb: ['ساندرا ماسون / رئاسة باربادوس', 'President of Barbados', 'رئيسة باربادوس', 'President of Barbados', 'ميا موتلي (رئيسة الوزراء)', 'Mia Mottley (Prime Minister)'],
  bz: ['الملك تشارلز الثالث (الحاكمة العامة: فرويلا تزالام)', 'King Charles III (Gov. Gen: Froyla Tzalam)', 'ملك بليز', 'Monarch of Belize', 'جوني بريسينيو (رئيس الوزراء)', 'Johnny Briceño (Prime Minister)'],
  ca: ['الملك تشارلز الثالث (الحاكمة العامة: ماري سيمون)', 'King Charles III (Gov. Gen: Mary Simon)', 'ملك كندا', 'King of Canada', 'رئيس وزراء كندا', 'Prime Minister of Canada'],
  cr: ['رئيس جمهورية كوستاريكا', 'President of Costa Rica', 'رئيس كوستاريكا', 'President of Costa Rica', 'مجلس الوزراء في سان خوسيه', 'Cabinet of Costa Rica'],
  cu: ['ميغيل دياز كانيل', 'Miguel Díaz-Canel', 'رئيس كوبا', 'President of Cuba', 'مانويل ماريرو كروز (رئيس الوزراء)', 'Manuel Marrero Cruz (Prime Minister)'],
  dm: ['سيلفاني بيرتون', 'Sylvanie Burton', 'رئيسة دومينيكا', 'President of Dominica', 'روزفلت سكيريت (رئيس الوزراء)', 'Roosevelt Skerrit (Prime Minister)'],
  do: ['لويس أبي نادر', 'Luis Abinader', 'رئيس جمهورية الدومينيكان', 'President of Dominican Republic', 'لويس أبي نادر', 'Luis Abinader'],
  sv: ['نجيب بقيلة', 'Nayib Bukele', 'رئيس السلفادور', 'President of El Salvador', 'نجيب بقيلة', 'Nayib Bukele'],
  gd: ['الملك تشارلز الثالث (الحاكمة العامة: سيسيل لا غريناد)', 'King Charles III (Gov. Gen: Cécile La Grenade)', 'ملك غرينادا', 'Monarch of Grenada', 'ديكون ميتشل (رئيس الوزراء)', 'Dickon Mitchell (Prime Minister)'],
  gt: ['برناردو أريفالو', 'Bernardo Arévalo', 'رئيس غواتيمالا', 'President of Guatemala', 'برناردو أريفالو', 'Bernardo Arévalo'],
  ht: ['المجلس الرئاسي الانتقالي في هايتي', 'Transitional Presidential Council of Haiti', 'المجلس الرئاسي الانتقالي', 'Transitional Council', 'رئيس وزراء هايتي الانتقالي', 'Transitional Prime Minister of Haiti'],
  hn: ['رئاسة جمهورية هندوراس', 'Presidency of Honduras', 'رئيس جمهورية هندوراس', 'President of Honduras', 'مجلس الوزراء في تيغوسيغالبا', 'Cabinet of Honduras'],
  jm: ['الملك تشارلز الثالث (الحاكم العام: باتريك ألين)', 'King Charles III (Gov. Gen: Patrick Allen)', 'ملك جامايكا', 'Monarch of Jamaica', 'أندرو هولنيس (رئيس الوزراء)', 'Andrew Holness (Prime Minister)'],
  mx: ['كلوديا شينباوم', 'Claudia Sheinbaum', 'رئيسة المكسيك', 'President of Mexico', 'كلوديا شينباوم', 'Claudia Sheinbaum'],
  ni: ['دانييل أورتيغا وروزاريو موريو', 'Daniel Ortega & Rosario Murillo', 'الرئاسة المشتركة لنيكاراغوا', 'Co-Presidency of Nicaragua', 'مجلس الوزراء في ماناغوا', 'Cabinet of Nicaragua'],
  pa: ['خوسيه راؤول مولينو', 'José Raúl Mulino', 'رئيس بنما', 'President of Panama', 'خوسيه راؤول مولينو', 'José Raúl Mulino'],
  kn: ['الملك تشارلز الثالث (الحاكمة العامة: مارسيلا ليبورد)', 'King Charles III (Gov. Gen: Marcella Liburd)', 'ملك سانت كيتس ونيفيس', 'Monarch', 'تيرينس درو (رئيس الوزراء)', 'Terrance Drew (Prime Minister)'],
  lc: ['الملك تشارلز الثالث (الحاكم العام: إيرول تشارلز)', 'King Charles III (Gov. Gen: Errol Charles)', 'ملك سانت لوسيا', 'Monarch', 'فيليب جيه بيير (رئيس الوزراء)', 'Philip J. Pierre (Prime Minister)'],
  vc: ['الملك تشارلز الثالث (الحاكمة العامة: سوزان دوغان)', 'King Charles III (Gov. Gen: Susan Dougan)', 'ملك سانت فنسنت', 'Monarch', 'رئيس وزراء سانت فنسنت وجزر غرينادين', 'Prime Minister'],
  tt: ['كريستين كانغالو', 'Christine Kangaloo', 'رئيسة ترينيداد وتوباغو', 'President of Trinidad & Tobago', 'رئيس وزراء ترينيداد وتوباغو', 'Prime Minister'],
  us: [
    'دونالد ترامب', 'Donald Trump',
    'رئيس الولايات المتحدة الأمريكية', 'President of the United States',
    'دونالد ترامب (رئيس الدولة والحكومة)', 'Donald Trump (Head of State & Gov)',
    [
      { roleAr: 'وزير الخارجية', roleEn: 'Secretary of State', nameAr: 'ماركو روبيو', nameEn: 'Marco Rubio' },
      { roleAr: 'وزير الدفاع', roleEn: 'Secretary of Defense', nameAr: 'بيت هيغسيث', nameEn: 'Pete Hegseth' },
      { roleAr: 'وزير الخزانة', roleEn: 'Secretary of Treasury', nameAr: 'سكوت بيسنت', nameEn: 'Scott Bessent' },
    ],
  ],

  // ===== 6. South America (12) =====
  ar: ['خافيير ميلي', 'Javier Milei', 'رئيس الأمة الأرجنتينية', 'President of Argentina', 'غييرمو فرانكوس (رئيس مجلس الوزراء)', 'Guillermo Francos (Chief of Cabinet)'],
  bo: ['رئيس دولة بوليفيا المتعددة القوميات', 'President of Bolivia', 'رئيس بوليفيا', 'President of Bolivia', 'مجلس الوزراء في لاباز وسوكري', 'Cabinet of Bolivia'],
  br: ['لويس إيناسيو لولا دا سيلفا', 'Luiz Inácio Lula da Silva', 'رئيس البرازيل', 'President of Brazil', 'لويس إيناسيو لولا دا سيلفا', 'Luiz Inácio Lula da Silva'],
  cl: ['رئيس جمهورية تشيلي', 'President of Chile', 'رئيس تشيلي', 'President of Chile', 'مجلس الوزراء في سانتياغو', 'Cabinet of Chile'],
  co: ['رئيس جمهورية كولومبيا', 'President of Colombia', 'رئيس كولومبيا', 'President of Colombia', 'مجلس الوزراء في بوغوتا', 'Cabinet of Colombia'],
  ec: ['دانيال نوبوا', 'Daniel Noboa', 'رئيس الإكوادور', 'President of Ecuador', 'دانيال نوبوا', 'Daniel Noboa'],
  gy: ['عرفان علي', 'Irfaan Ali', 'رئيس غيانا', 'President of Guyana', 'مارك فيليبس (رئيس الوزراء)', 'Mark Phillips (Prime Minister)'],
  py: ['سانتياغو بينيا', 'Santiago Peña', 'رئيس باراغواي', 'President of Paraguay', 'سانتياغو بينيا', 'Santiago Peña'],
  pe: ['رئيس جمهورية بيرو', 'President of Peru', 'رئيس بيرو', 'President of Peru', 'رئيس مجلس وزراء بيرو', 'Prime Minister of Peru'],
  sr: ['رئيس جمهورية سورينام', 'President of Suriname', 'رئيس سورينام', 'President of Suriname', 'مجلس الوزراء في باراماريبو', 'Cabinet of Suriname'],
  uy: ['ياماندو أورسي', 'Yamandú Orsi', 'رئيس أوروغواي', 'President of Uruguay', 'ياماندو أورسي', 'Yamandú Orsi'],
  ve: ['رئاسة جمهورية فنزويلا', 'Presidency of Venezuela', 'رئيس فنزويلا', 'President of Venezuela', 'نيابة الرئاسة ومجلس الوزراء في كاراكاس', 'Executive Cabinet in Caracas'],

  // ===== 7. Oceania (14) =====
  au: ['الملك تشارلز الثالث (الحاكمة العامة: سام موستين)', 'King Charles III (Gov. Gen: Sam Mostyn)', 'ملك أستراليا', 'King of Australia', 'أنتوني ألبانيز (رئيس الوزراء)', 'Anthony Albanese (Prime Minister)'],
  fj: ['راتو نايكاما لالابالافو', 'Ratu Naiqama Lalabalavu', 'رئيس فيجي', 'President of Fiji', 'سيتيفيني رابوكا (رئيس الوزراء)', 'Sitiveni Rabuka (Prime Minister)'],
  ki: ['تانيتي ماماو', 'Taneti Maamau', 'رئيس كيريباتي', 'President of Kiribati', 'تانيتي ماماو', 'Taneti Maamau'],
  mh: ['هيلدا هاين', 'Hilda Heine', 'رئيسة جزر مارشال', 'President of Marshall Islands', 'هيلدا هاين', 'Hilda Heine'],
  fm: ['ويسلي سيمينا', 'Wesley Simina', 'رئيس ميكرونيسيا', 'President of Micronesia', 'ويسلي سيمينا', 'Wesley Simina'],
  nr: ['ديفيد أديانغ', 'David Adeang', 'رئيس ناورو', 'President of Nauru', 'ديفيد أديانغ', 'David Adeang'],
  nz: ['الملك تشارلز الثالث (الحاكمة العامة: سيندي كيرو)', 'King Charles III (Gov. Gen: Cindy Kiro)', 'ملك نيوزيلندا', 'King of New Zealand', 'كريستوفر لوكسون (رئيس الوزراء)', 'Christopher Luxon (Prime Minister)'],
  pw: ['سورانجل ويبس الابن', 'Surangel Whipps Jr.', 'رئيس بالاو', 'President of Palau', 'سورانجل ويبس الابن', 'Surangel Whipps Jr.'],
  pg: ['الملك تشارلز الثالث (الحاكم العام: بوب داداي)', 'King Charles III (Gov. Gen: Bob Dadae)', 'ملك بابوا غينيا الجديدة', 'Monarch', 'جيمس مارابي (رئيس الوزراء)', 'James Marape (Prime Minister)'],
  ws: ['أفيوغا فآليتوا سوالاوفو الثاني', 'Tuimalealiʻifano Vaʻaletoʻa Sualauvi II', 'رأس دولة ساموا', 'O le Ao o le Malo of Samoa', 'فيامي نعومي ماتافا (رئيسة الوزراء)', 'Fiamē Naomi Mataʻafa (Prime Minister)'],
  sb: ['الملك تشارلز الثالث (الحاكم العام: ديفيد تيفا كابو)', 'King Charles III (Gov. Gen: David Tiva Kapu)', 'ملك جزر سليمان', 'Monarch', 'جيريمياه مانيلي (رئيس الوزراء)', 'Jeremiah Manele (Prime Minister)'],
  to: ['الملك توبو السادس', 'King Tupou VI', 'ملك تونغا', 'King of Tonga', 'رئيس وزراء تونغا', 'Prime Minister of Tonga'],
  tv: ['الملك تشارلز الثالث (الحاكم العام: توفيغا فاليو فالااني)', 'King Charles III (Gov. Gen: Tofiga Vaevalu Falani)', 'ملك توفالو', 'Monarch of Tuvalu', 'فيليتي تيو (رئيس الوزراء)', 'Feleti Teo (Prime Minister)'],
  vu: ['نيكينيك فوروبارافو', 'Nikenike Vurobaravu', 'رئيس فانواتو', 'President of Vanuatu', 'رئيس وزراء فانواتو', 'Prime Minister of Vanuatu'],
};

function defaultCabinetMinisters(country: CountryRecord): CountryMinister[] {
  return [
    {
      roleAr: 'وزير الشؤون الخارجية',
      roleEn: 'Minister of Foreign Affairs',
      nameAr: `حقيبة الخارجية (${country.capitalLocalized.ar})`,
      nameEn: `Ministry of Foreign Affairs (${country.capital})`,
    },
    {
      roleAr: 'وزير الدفاع والأمن',
      roleEn: 'Minister of Defense & Security',
      nameAr: `حقيبة الدفاع (${country.capitalLocalized.ar})`,
      nameEn: `Ministry of Defense (${country.capital})`,
    },
    {
      roleAr: 'وزير المالية والاقتصاد',
      roleEn: 'Minister of Finance & Economy',
      nameAr: `حقيبة المالية (${country.capitalLocalized.ar})`,
      nameEn: `Ministry of Finance (${country.capital})`,
    },
    {
      roleAr: 'وزير الداخلية',
      roleEn: 'Minister of Interior',
      nameAr: `حقيبة الداخلية (${country.capitalLocalized.ar})`,
      nameEn: `Ministry of Interior (${country.capital})`,
    },
  ];
}

export function getCountryGovernance(
  country: CountryRecord,
  governmentAr: string,
  governmentEn: string
): CountryGovernanceInfo {
  const entry = COMPACT_196_GOVERNANCE[country.iso2];
  if (entry) {
    return {
      headOfStateAr: entry[0],
      headOfStateEn: entry[1],
      headTitleAr: entry[2],
      headTitleEn: entry[3],
      headOfGovAr: entry[4],
      headOfGovEn: entry[5],
      ministers: entry[6] && entry[6].length > 0 ? entry[6] : defaultCabinetMinisters(country),
    };
  }

  if (country.isTerritory && country.parentCountry) {
    return {
      headOfStateAr: `سلطة الحكم في ${country.parentCountry.ar} / الممثل الإداري المحلي`,
      headOfStateEn: `Head of State of ${country.parentCountry.en} / Local Representative`,
      headTitleAr: 'السيادة العليا',
      headTitleEn: 'Sovereign Authority',
      headOfGovAr: `رئيس الحكومة / المجلس التنفيذي المحلي في ${country.capitalLocalized.ar}`,
      headOfGovEn: `Local Chief Executive / Council in ${country.capital}`,
      ministers: [
        {
          roleAr: 'وزير / مفوض المالية والإدارة المحلية',
          roleEn: 'Minister / Commissioner of Finance & Administration',
          nameAr: `المجلس التنفيذي الإقليمي (${country.capitalLocalized.ar})`,
          nameEn: `Territorial Executive Cabinet (${country.capital})`,
        },
        {
          roleAr: 'الشؤون الخارجية والدفاع',
          roleEn: 'Foreign Affairs & Defense',
          nameAr: `حكومة ${country.parentCountry.ar}`,
          nameEn: `Government of ${country.parentCountry.en}`,
        },
      ],
    };
  }

  const isMonarchy =
    governmentAr.includes('ملكي') ||
    governmentAr.includes('إمارة') ||
    governmentAr.includes('سلطنة') ||
    governmentEn.toLowerCase().includes('monarchy');

  return {
    headOfStateAr: isMonarchy
      ? `العاهل / الملك الدستوري لدولة ${country.names.ar}`
      : `رئيس دولة ${country.names.ar} (${country.capitalLocalized.ar})`,
    headOfStateEn: isMonarchy
      ? `Monarch of ${country.name}`
      : `President of ${country.name}`,
    headTitleAr: isMonarchy ? 'عاهل الدولة' : 'رئيس الدولة',
    headTitleEn: isMonarchy ? 'Head of State / Monarch' : 'Head of State / President',
    headOfGovAr: `رئيس مجلس الوزراء في ${country.capitalLocalized.ar}`,
    headOfGovEn: `Prime Minister of ${country.name}`,
    ministers: defaultCabinetMinisters(country),
  };
}
