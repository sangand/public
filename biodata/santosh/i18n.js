// Translations for the biodata page.
//
// Telugu is keyed by the exact English string used in data-*.js, so every
// data variant is covered without a separate file per language. Any string
// missing from the dictionary (numbers, phone numbers, amounts, new text added
// later) simply falls back to the English original.
const I18N = {
  languages: [
    { code: 'en', label: 'English' },
    { code: 'te', label: 'తెలుగు' }
  ],

  // Static UI text rendered by app.js (not part of DATA).
  ui: {
    en: {
      viewProof: label => `View ${label}`,
      networthAria: 'View Net Worth details',
      networthTitle: 'View details',
      incomeProof: 'Income Proof',
      assets: 'Assets',
      amount: 'Amount',
      totalAssets: 'Total Assets',
      liabilities: 'Liabilities',
      note: 'Note:',
      faqs: 'Frequently Asked Questions',
      q: 'Q:',
      a: 'A:',
      close: 'Close',
      closeDialog: 'Close dialog',
      langSwitch: 'Language'
    },
    te: {
      viewProof: label => `${label} చూడండి`,
      networthAria: 'నికర ఆస్తి వివరాలు చూడండి',
      networthTitle: 'వివరాలు చూడండి',
      incomeProof: 'ఆదాయ రుజువు',
      assets: 'ఆస్తులు',
      amount: 'మొత్తం',
      totalAssets: 'మొత్తం ఆస్తులు',
      liabilities: 'అప్పులు',
      note: 'గమనిక:',
      faqs: 'తరచుగా అడిగే ప్రశ్నలు',
      q: 'ప్ర:',
      a: 'జ:',
      close: 'మూసివేయి',
      closeDialog: 'డైలాగ్ మూసివేయి',
      langSwitch: 'భాష'
    }
  },

  te: {
    // Page
    'Santosh': 'సంతోష్',
    'Biodata': 'బయోడేటా',
    'Santosh Kumar': 'సంతోష్ కుమార్',

    // Photo captions / alt text
    '3-May-2026 · Hyderabad': '3-మే-2026 · హైదరాబాద్',
    '8-Apr-2025 · Kanya Kumari': '8-ఏప్రిల్-2025 · కన్యాకుమారి',
    '9-Apr-2025 · Kovalam, Kerala': '9-ఏప్రిల్-2025 · కోవళం, కేరళ',
    '15-May-2025 · Vijayawada': '15-మే-2025 · విజయవాడ',
    'Hyderabad, May 2026': 'హైదరాబాద్, మే 2026',
    'Kanya Kumari, Apr 2025': 'కన్యాకుమారి, ఏప్రిల్ 2025',
    'Kovalam, Kerala, Apr 2025': 'కోవళం, కేరళ, ఏప్రిల్ 2025',
    'Vijayawada, May 2025': 'విజయవాడ, మే 2025',

    // Labels
    'Name': 'పేరు',
    'Born': 'జననం',
    'Physique': 'శరీర ఆకృతి',
    'Horoscope': 'జాతకం',
    'Education': 'విద్య',
    'Profession': 'వృత్తి',
    'Income': 'ఆదాయం',
    'Net worth': 'నికర ఆస్తి',
    'Family': 'కుటుంబం',
    'Caste': 'కులం',
    'Current Address': 'ప్రస్తుత చిరునామా',
    'Native Address': 'స్వస్థల చిరునామా',
    'Requirements': 'అవసరాలు',
    'Contact': 'సంప్రదించండి',

    // Values
    'Gandi Santosh Kumar': 'గండి సంతోష్ కుమార్',
    '10-Jan-1989, 1:46 PM, Razam': '10-జనవరి-1989, మధ్యాహ్నం 1:46, రాజాం',
    '169 cms, fair, lean, 64 kg': '169 సెం.మీ., తెల్లని ఛాయ, సన్నని ఆకృతి, 64 కిలోలు',
    'Dhanishta-3, Kumbha rāsi': 'ధనిష్ఠ 3వ పాదం, కుంభ రాశి',
    'B.Tech.(CSE), Andhra university college of engineering': 'బి.టెక్. (సి.ఎస్.ఇ.), ఆంధ్ర విశ్వవిద్యాలయ ఇంజనీరింగ్ కళాశాల',
    'R&D Staff Software Engineer': 'R&D స్టాఫ్ సాఫ్ట్‌వేర్ ఇంజనీర్',
    'Broadcom': 'బ్రాడ్‌కామ్',
    'Financial district, Hyderabad': 'ఫైనాన్షియల్ డిస్ట్రిక్ట్, హైదరాబాద్',
    '~3 crores / year': 'సంవత్సరానికి ~3 కోట్లు',
    '(Cash + RSU)': '(నగదు + RSU)',
    'IT returns': 'ఐటీ రిటర్నులు',
    'Jun 2026 Payslip': 'జూన్ 2026 పేస్లిప్',
    '~10 to 15 crores': '~10 నుండి 15 కోట్లు',
    'Father - Farming + Business': 'తండ్రి - వ్యవసాయం + వ్యాపారం',
    'Mother - Expired (2023)': 'తల్లి - కీర్తిశేషులు (2023)',
    'Sister (younger) – Married, 2 kids': 'చెల్లెలు – వివాహితురాలు, ఇద్దరు పిల్లలు',
    'Bro-in-law – Chief manager (SBI)': 'బావ – చీఫ్ మేనేజర్ (SBI)',
    'Velama': 'వెలమ',
    'Gachibowli, Hyderabad': 'గచ్చిబౌలి, హైదరాబాద్',
    'Naidu colony, Bobbili, Vizianagaram': 'నాయుడు కాలనీ, బొబ్బిలి, విజయనగరం',
    "Just one - If I like the girl after talking to her in person, I'll proceed.": 'ఒక్కటే - అమ్మాయిని నేరుగా కలిసి మాట్లాడిన తర్వాత నచ్చితే ముందుకు వెళ్తాను.',

    // Closing note
    "I've plenty of knowledge about life and marriage, not just software.": 'నాకు సాఫ్ట్‌వేర్ గురించే కాకుండా, జీవితం మరియు పెళ్లి గురించి కూడా బాగా అవగాహన ఉంది.',
    'If you are seeing this page and are skeptical or confused and not sure whether to take the next step, I\'d recommend pinging me at': 'మీరు ఈ పేజీ చూస్తూ, సందేహంగా లేదా అయోమయంగా ఉండి, తదుపరి అడుగు వేయాలో వద్దో తెలియకపోతే, దయచేసి ఈ నంబరులో నన్ను సంప్రదించండి:',

    // Net worth modal
    'Net Worth Details': 'నికర ఆస్తి వివరాలు',
    'Independent House': 'ఇండిపెండెంట్ హౌస్',
    'Cash + Equivalents': 'నగదు + సమానమైనవి',
    'PF': 'పీఎఫ్',
    'PPF': 'పీపీఎఫ్',
    'Vehicles': 'వాహనాలు',
    'Equity - India': 'ఈక్విటీ - భారతదేశం',
    'Equity - US': 'ఈక్విటీ - అమెరికా',
    'Nil': 'లేవు',
    "1. I'd inherit ancestral property (agricultural lands) of 1.5 acres whose current market value is around 30,00,000. But I'm not counting it in my networth as I'm not relying on it. But it can also be counted.": '1. నాకు వారసత్వంగా 1.5 ఎకరాల పూర్వీకుల ఆస్తి (వ్యవసాయ భూములు) వస్తుంది, దాని ప్రస్తుత మార్కెట్ విలువ సుమారు 30,00,000. కానీ దానిపై ఆధారపడటం లేదు కాబట్టి నా నికర ఆస్తిలో లెక్కించడం లేదు. అయితే దాన్ని కూడా లెక్కలోకి తీసుకోవచ్చు.',
    '2. All the above numbers are approximates and computed as of December 2026.': '2. పై సంఖ్యలన్నీ సుమారు విలువలు, డిసెంబర్ 2026 నాటికి లెక్కించినవి.',

    "Why haven't you purchased a flat in Hyderabad yet?": 'మీరు ఇంకా హైదరాబాద్‌లో ఫ్లాట్ ఎందుకు కొనలేదు?',
    'From an investment perspective, financial assets offer higher compounding and liquidity. However, a home is about family comfort and peace of mind. I am open to buying a home after marriage so the girl and I can choose the locality and flat together according to her preferences.': 'పెట్టుబడి కోణంలో చూస్తే, ఆర్థిక ఆస్తులు ఎక్కువ వృద్ధిని, సులభంగా నగదుగా మార్చుకునే సౌలభ్యాన్ని ఇస్తాయి. అయితే ఇల్లు అంటే కుటుంబ సౌకర్యం, మనశ్శాంతి. పెళ్లి తర్వాత అమ్మాయి ఇష్టాలకు అనుగుణంగా ఇద్దరం కలిసి ప్రాంతాన్ని, ఫ్లాట్‌ను ఎంచుకుని ఇల్లు కొనడానికి నేను సిద్ధంగా ఉన్నాను.',

    'Why not buy plots or agricultural lands?': 'ప్లాట్లు లేదా వ్యవసాయ భూములు ఎందుకు కొనరు?',
    'Plots and agricultural lands carry high liquidity risk, legal verification issues, encroachment concerns, and maintenance hassles. I prefer liquid, hassle-free financial assets that compound passively without physical overhead.': 'ప్లాట్లు, వ్యవసాయ భూములను అవసరమైనప్పుడు త్వరగా అమ్మడం కష్టం; న్యాయపరమైన ధృవీకరణ సమస్యలు, ఆక్రమణల భయం, నిర్వహణ ఇబ్బందులు కూడా ఉంటాయి. భౌతిక నిర్వహణ అవసరం లేకుండా, సులభంగా నగదుగా మార్చుకోగల, ఇబ్బంది లేని ఆర్థిక ఆస్తులనే నేను ఇష్టపడతాను.',

    'Why not invest in Gold?': 'బంగారంలో ఎందుకు పెట్టుబడి పెట్టరు?',
    'Gold is a good hedge and helps preserve capital in times of uncertainty, and Gold ETFs make it easy to hold without theft risk, locker fees or making charges. But gold is a non-productive asset—it produces no business earnings or dividends, so its returns depend only on price appreciation. Over the long term, I prefer equities that actively compound wealth through earnings growth. I may add a small allocation to Gold ETFs later for diversification, while gold jewellery for personal or family occasions is a separate matter.': 'పెట్టుబడిని కాపాడుకోవడానికి, అనిశ్చిత సమయాల్లో రక్షణగా బంగారం మంచిదే; గోల్డ్ ETFల ద్వారా దొంగతనం భయం, లాకర్ రుసుములు, తయారీ ఛార్జీలు లేకుండానే సులభంగా కలిగి ఉండవచ్చు. కానీ బంగారం ఆదాయం ఇవ్వని ఆస్తి—వ్యాపార లాభాలు లేదా డివిడెండ్లు రావు, కేవలం ధర పెరుగుదల పైనే రాబడి ఆధారపడుతుంది. దీర్ఘకాలంలో, ఆదాయ వృద్ధి ద్వారా సంపదను చురుగ్గా పెంచే ఈక్విటీలను నేను ఇష్టపడతాను. వైవిధ్యం కోసం భవిష్యత్తులో గోల్డ్ ETFలలో కొద్ది భాగం పెట్టవచ్చు; వ్యక్తిగత లేదా కుటుంబ శుభకార్యాల కోసం బంగారు ఆభరణాలు కొనడం వేరే విషయం.',

    'Why are you not investing in real estate?': 'రియల్ ఎస్టేట్‌లో ఎందుకు పెట్టుబడి పెట్టడం లేదు?',
    "Residential rental yields in India are quite low (~2-3%) and physical properties carry liquidity risk and maintenance/tenant hassles. If I decide to allocate capital to real estate in the future, I prefer liquid, hassle-free commercial instruments like REITs.": 'భారతదేశంలో నివాస ఆస్తుల అద్దె ఆదాయం చాలా తక్కువ (~2-3%), పైగా భౌతిక ఆస్తులను త్వరగా అమ్మడం కష్టం, నిర్వహణ/అద్దెదారుల ఇబ్బందులు ఉంటాయి. భవిష్యత్తులో రియల్ ఎస్టేట్‌లో పెట్టుబడి పెట్టాలనుకుంటే, REITల వంటి సులభంగా నగదుగా మార్చుకోగల, ఇబ్బంది లేని వాణిజ్య సాధనాలనే ఎంచుకుంటాను.',

    'Why invest substantially in Indian equity?': 'భారతీయ ఈక్విటీలో ఎక్కువగా ఎందుకు పెట్టుబడి పెడుతున్నారు?',
    "Historically, Indian equity has significantly outpaced inflation and physical assets over the long term. Given India's ongoing economic growth, disciplined equity investing remains one of the best vehicles for long-term wealth compounding.": 'చరిత్రను చూస్తే, దీర్ఘకాలంలో భారతీయ ఈక్విటీలు ద్రవ్యోల్బణాన్ని, భౌతిక ఆస్తులను గణనీయంగా మించి లాభాలు ఇచ్చాయి. భారతదేశ ఆర్థిక వృద్ధిని దృష్టిలో ఉంచుకుంటే, క్రమశిక్షణతో ఈక్విటీలలో పెట్టుబడి పెట్టడం దీర్ఘకాలిక సంపద వృద్ధికి ఉత్తమ మార్గాలలో ఒకటి.',

    'Why keep a large portion in Broadcom shares?': 'బ్రాడ్‌కామ్ షేర్లలో ఎక్కువ భాగం ఎందుకు ఉంచారు?',
    'These shares are part of my compensation and performance grants. Broadcom is a global leader and a primary beneficiary of the AI and semiconductor boom. While I am holding them to capitalize on this growth cycle, I actively monitor the allocation and plan to diversify into other assets over time.': 'ఈ షేర్లు నా వేతనంలో, పనితీరు ఆధారిత గ్రాంట్లలో భాగం. బ్రాడ్‌కామ్ ప్రపంచ స్థాయి సంస్థ, AI మరియు సెమీకండక్టర్ బూమ్ వల్ల ప్రధానంగా లాభపడేది. ఈ వృద్ధి దశను ఉపయోగించుకోవడానికి వాటిని ఉంచుకున్నాను, అయితే కేటాయింపును గమనిస్తూ, కాలక్రమేణా ఇతర ఆస్తుల్లోకి వైవిధ్యపరచాలని ప్రణాళిక చేస్తున్నాను.'
  }
};
