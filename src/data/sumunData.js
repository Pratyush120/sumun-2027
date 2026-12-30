// Shared lowercase kebab-case photo map for all 39 unique Secretariat members
export const secretariatPhotos = {
  'Abhipsa Mohanty': '/secretariat/abhipsa-mohanty.jpg',
  'Adarsh Agrawalla': '/secretariat/adarsh-agrawalla.jpg',
  'Aditi Pandey': '/secretariat/aditi-pandey.jpg',
  'Adyasha Anuska Sahu': '/secretariat/adyasha-anuska-sahu.jpg',
  'Adyasha Panda': '/secretariat/adyasha-panda.jpg',
  'Ajay Sinha': '/secretariat/ajay-sinha.jpg',
  'Amit Mohanty': '/secretariat/amit-mohanty.jpg',
  'Anjali Panigrahi': '/secretariat/anjali-panigrahi.jpg',
  'Anurag Mohanty': '/secretariat/anurag-mohanty.jpg',
  'Anushka Sahu': '/secretariat/anushka-sahu.jpg',
  'Archit Pati': '/secretariat/archit-pati.jpg',
  'Aryaman Das': '/secretariat/aryaman-das.jpg',
  'Aryan Panda': '/secretariat/aryan-panda.jpg',
  'Ashutosh Dalai': '/secretariat/ashutosh-dalai.jpg',
  'CH Tanisha': '/secretariat/ch-tanisha.jpg',
  'Debanshi Swain': '/secretariat/debanshi-swain.jpg',
  'Dhanurjaya Jena': '/secretariat/dhanurjaya-jena.jpg',
  'Digdarshan Mohanty': '/secretariat/digdarshan-mohanty.jpg',
  'Diptesh Ku. Maharaj': '/secretariat/diptesh-ku-maharaj.jpg',
  'Mayank Mohapatra': '/secretariat/mayank-mohapatra.jpg',
  'Muskan Padhiary': '/secretariat/muskan-padhiary.jpg',
  'Nishan Mishra': '/secretariat/nishan-mishra.jpg',
  'Nishit Ram': '/secretariat/nishit-ram.jpg',
  'Pratikshya Paramita': '/secretariat/pratikshya-paramita.jpg',
  'Pratyush Bebabrata': '/secretariat/pratyush-bebabrata.jpg',
  'Pratyush Mohanty': '/secretariat/pratyush-mohanty.jpg',
  'Prishita Sahoo': '/secretariat/prishita-sahoo.jpg',
  'Priyanshu Das': '/secretariat/priyanshu-das.jpg',
  'Samparna Routray': '/secretariat/samparna-routray.jpg',
  'Sanjana Mohanta': '/secretariat/sanjana-mohanta.jpg',
  'Saphalya Mohanty': '/secretariat/saphalya-mohanty.jpg',
  'Satyam Pattnaik': '/secretariat/satyam-pattnaik.jpg',
  'Shreya Sahu': '/secretariat/shreya-sahu.jpg',
  'Subhendu Gupta': '/secretariat/subhendu-gupta.jpg',
  'Suvankshya Nayak': '/secretariat/suvankshya-nayak.jpg',
  'Swoyamshree Mohanty': '/secretariat/swoyamshree-mohanty.jpg',
  'Tejaswini Dash': '/secretariat/tejaswini-dash.jpg',
  'Titiksha Sahu': '/secretariat/titiksha-sahu.jpg',
  Utkarsh: '/secretariat/utkarsh.jpg',
}

export const getSecretariatPhoto = (name) => secretariatPhotos[name] || null

// ============================================================
// SUMUN 2027 — Single Source of Truth Data Module
// Update links, portraits, bios, sponsors, and gallery items here.
// ============================================================

export const conferenceTiming = {
  // Opening ceremony & closing gavel in IST (UTC+05:30)
  startISO: '2027-01-29T09:00:00+05:30',
  dayTwoStartISO: '2027-01-30T09:00:00+05:30',
  endISO: '2027-01-30T18:00:00+05:30',
  displayLabel: '29–30 JANUARY 2027 · 09:00 IST',
  venue: 'Silicon University, Bhubaneswar, Odisha',
}

export const conference = {
  shortName: "SUMUN '27",
  name: 'Silicon University Model United Nations',
  year: '2027',
  edition: '9th Edition',
  editionRoman: 'IX',
  motto: 'Revolution Through Resolution',
  subMotto: 'A brighter, more peaceful world',
  dates: '29–30 January 2027',
  datesShort: '29–30 JAN 2027',
  venue: 'Silicon University, Bhubaneswar, Odisha',
  venueShort: 'BHUBANESWAR',
  organiser: 'Silicon Meta Academics Cell',
  instagramHandle: '@sumunbbsr',
  instagramUrl: 'https://www.instagram.com/sumunbbsr/',
  websiteUrl: 'https://sumun.live',
  contactEmail: '', // Optional: add official email e.g. 'secretariat@sumun.live'
  calendarUrl: '/sumun-2027.ics',
  fees: {
    single: '₹1,300',
    double: '₹2,600',
    note: 'Open to all without eligibility constraints.',
  },
  registrationForms: [
    {
      label: 'Siliconites',
      sublabel: 'Current Silicon University students',
      url: import.meta.env.VITE_SILICONITES_FORM_URL?.trim() || '',
    },
    {
      label: 'Non-Siliconites',
      sublabel: 'External school & university delegates',
      url: import.meta.env.VITE_NON_SILICONITES_FORM_URL?.trim() || '',
    },
  ],
  fallbackRegisterUrl: 'https://sumun.live',
}

// Complete 11-section editorial index (used by mobile drawer & footer)
export const sectionIndex = [
  { id: 'hero', numeral: 'I', label: 'Home' },
  { id: 'about', numeral: 'II', label: 'About SUMUN' },
  { id: 'message', numeral: 'III', label: 'Secretary General’s Message' },
  { id: 'testimonials', numeral: 'IV', label: 'Core Testimonials' },
  { id: 'committees', numeral: 'V', label: 'Committees' },
  { id: 'executive-board', numeral: 'VI', label: 'Executive Board' },
  { id: 'secretariat', numeral: 'VII', label: 'The Secretariat' },
  { id: 'sponsors', numeral: 'VIII', label: 'Previous Sponsors' },
  { id: 'gallery', numeral: 'IX', label: 'Gallery' },
  { id: 'faq', numeral: 'X', label: 'FAQ & Guidelines' },
  { id: 'contact', numeral: 'XI', label: 'Contact Us' },
]

// Concise single-row desktop navbar links
export const desktopNavLinks = [
  { id: 'about', label: 'About' },
  { id: 'committees', label: 'Committees' },
  { id: 'executive-board', label: 'EB' },
  { id: 'secretariat', label: 'Secretariat' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

// Section 1 — Hero 4 crystal-clear chapters with direct routing & committee auto-open
export const heroChapters = [
  {
    numeral: 'I',
    railDesktop: 'I · OVERVIEW',
    railMobile: 'I Home',
    name: 'Overview',
    kicker: 'SILICON UNIVERSITY',
    eyebrow: '9TH EDITION · 29–30 JANUARY 2027 · SILICON UNIVERSITY, ODISHA',
    headlineParts: [
      { text: 'MODEL UNITED', italic: false },
      { text: 'Nations', italic: true },
      { text: '2027', italic: true, year: true },
    ],
    sub: 'Revolution Through Resolution — two days of global diplomacy, rigorous debate, and community hosted by Silicon Meta Academics Cell.',
    primaryCta: { label: 'Register Now', action: { type: 'register' } },
    secondaryLinks: [
      { label: 'Committees', target: '#committees' },
      { label: 'Secretariat', target: '#secretariat' },
    ],
    microCue: 'Scroll down to explore the journey, or use the tabs below.',
    still: '/hero-poster.jpg',
  },
  {
    numeral: 'II',
    railDesktop: 'II · COMMITTEES',
    railMobile: 'II Comms',
    name: 'Committees',
    eyebrow: 'FIVE COMMITTEES · FIRST-TIMERS & VETERANS WELCOME',
    headlineParts: [
      { text: 'FIVE GLOBAL', italic: false },
      { text: 'Committees', italic: true },
    ],
    sub: 'Debate journalism, gender equity, global policy, clean energy, and international economics across five curated chambers.',
    committeeChips: [
      { id: 'ipc', label: 'IPC' },
      { id: 'uncsw', label: 'UNCSW' },
      { id: 'unga', label: 'UNGA Plenary' },
      { id: 'irena', label: 'IRENA' },
      { id: 'g20', label: 'G20' },
    ],
    primaryCta: { label: 'Explore All Committees', action: { type: 'scroll', target: '#committees' } },
    secondaryLinks: [{ label: 'Delegate Kit & Cash Awards', target: '#about' }],
    still: '/chapter-2.jpg',
  },
  {
    numeral: 'III',
    railDesktop: 'III · SECRETARIAT',
    railMobile: 'III Team',
    name: 'Secretariat',
    eyebrow: 'CORE SECRETARIAT · FINANCE · 7 DEPARTMENTS',
    headlineParts: [
      { text: 'MEET THE', italic: false },
      { text: 'Secretariat', italic: true },
    ],
    sub: "Continuing an eight-edition legacy from SITMUN, led by Silicon University's organising officers and Core Secretariat.",
    metrics: [
      { value: '39', label: 'Officers' },
      { value: '7', label: 'Departments' },
      { value: '9th', label: 'Edition' },
    ],
    primaryCta: { label: 'Meet the Secretariat', action: { type: 'scroll', target: '#secretariat' } },
    secondaryLinks: [
      { label: "Secretary General's Letter", target: '#message' },
      { label: 'Executive Board', target: '#executive-board' },
    ],
    still: '/chapter-3.jpg',
  },
  {
    numeral: 'IV',
    railDesktop: 'IV · REGISTER',
    railMobile: 'IV Register',
    name: 'Register',
    eyebrow: 'OPEN TO ALL · NO ELIGIBILITY CONSTRAINTS',
    headlineParts: [
      { text: 'TAKE YOUR', italic: false },
      { text: 'Seat', italic: true },
      { text: 'IN 2027', italic: false, year: true },
    ],
    sub: 'Includes official Delegate Kit, hospitality (accommodation, meals & local transport), recognition & cash awards, and official certification.',
    tariffs: [
      { label: 'Single Delegation', price: '₹1,300' },
      { label: 'Double Delegation', price: '₹2,600' },
    ],
    primaryCta: { label: 'Register as a Delegate', action: { type: 'register' } },
    secondaryLinks: [
      { label: 'FAQs & Guidelines', target: '#faq' },
      { label: 'Contact Secretariat', target: '#contact' },
    ],
    still: '/chapter-4.jpg',
  },
]

// Section 2 — About SUMUN
export const aboutData = {
  ribbon: ['29–30 JAN 2027', '5 COMMITTEES', '9TH EDITION', 'BHUBANESWAR'],
  blocks: [
    {
      kicker: '01 • The Conference',
      title: 'About',
      accent: 'SUMUN',
      body: "Silicon University Model United Nations (SUMUN) is the flagship diplomatic simulation at Silicon University, Bhubaneswar, continuing an eight-edition legacy that began as SITMUN and evolved with the university's transition in 2025—making this the 9th Edition (29–30 January 2027). Over two days of structured deliberation, delegates move beyond textbook theory to real-time global governance across sovereign alliances, energy transitions, gender equity, and independent press scrutiny.",
    },
    {
      kicker: '02 • The Institution',
      title: 'About',
      accent: 'Silicon University',
      body: 'Formerly Silicon Institute of Technology, Bhubaneswar; established in 2001 with over two decades of academic legacy in science, engineering, and technology, officially upgraded to Silicon University on 31 January 2024. Committed to intellectual growth, professional ethics, research, entrepreneurship, and nation-building.',
    },
    {
      kicker: '03 • The Organiser',
      title: 'Meta Academics',
      accent: 'Cell',
      body: "Silicon University's society for literature, debating, and public discourse, anchoring flagship intellectual events including SUMUN and Sabdatattva.",
    },
  ],
  perks: [
    {
      num: '01',
      title: 'Official Delegate Kit',
      detail: 'Essential conference materials, stationery, and exclusive goodies.',
    },
    {
      num: '02',
      title: 'Hospitality',
      detail: 'Comfortable accommodation, meals, and local transportation throughout the conference.',
    },
    {
      num: '03',
      title: 'Experienced Executive Board',
      detail: 'Seasoned MUN leaders ensuring high-quality debate.',
    },
    {
      num: '04',
      title: 'Recognition & Cash Awards',
      detail: 'Awards and cash prizes for outstanding performance.',
    },
    {
      num: '05',
      title: 'Official Certification',
      detail: 'Official certificate of participation for all delegates.',
    },
  ],
  editorialPhotos: [
    {
      src: '/chapter-2.jpg',
      alt: 'Processional boulevard leading toward the conference chamber',
      caption: 'Edition IX — The Road to Resolution',
    },
    {
      src: '/chapter-3.jpg',
      alt: 'Neoclassical facade representing institutional diplomacy',
      caption: 'Silicon University • Bhubaneswar, Odisha',
    },
  ],
}

// Section 3 — Message from Secretary General (verbatim brochure text)
export const secretaryGeneralMessage = {
  headlineLead: 'A Welcome to',
  headlineAccent: 'SUMUN 2027',
  subMotto: 'A brighter, more peaceful world • Revolution through Resolution',
  paragraphs: [
    'Esteemed delegates, The direction of international affairs depends not only on the institutions we represent but also on the values and ideas we bring to the discussion. When different interests and opinions come together, progress does not always come through easy agreements. It takes patience, mutual respect, and a willingness to understand different perspectives. Meaningful participation in public life means expressing our views with confidence while remaining open to others and working towards solutions that benefit everyone.',
    'On behalf of the Secretariat, it is our distinct privilege to welcome you to Silicon University Model United Nations (SUMUN) 2027. Thoughtfully curated to mirror the multifaceted nature of contemporary diplomacy, this edition convenes five distinct platforms of engagement. Each committee reflects a vital dimension of international cooperation, institutional responsibility, and public communication, offering delegates a rigorous arena in which policy meets principled discourse.',
    'We warmly invite all participants to approach this conference with careful preparation, an open mind, and respect for different opinions. True diplomacy is not just about speaking well; it is also about listening to others, presenting ideas with clear reasoning, and working together to find meaningful solutions.',
    'Whether this is your first Model United Nations conference or you are returning to a platform you already know and value, we hope SUMUN 2027 will be a rewarding experience. May it help you improve your research and analytical skills, build confidence in negotiation, and develop the ability to work with others towards common goals.',
    'As you undertake your preparations for your respective roles, we strongly encourage each of you to approach every session with diplomatic discipline, intellectual rigour, and an unwavering spirit of constructive collaboration. May your experience here challenge your assumptions, inspire vibrant debate, and broaden your global perspectives. It is with immense warmth and enthusiasm that we look forward to welcoming you to the Silicon University campus for what promises to be an extraordinary and impactful conference.',
  ],
  author: 'Adarsh Agrawalla',
  role: 'Secretary General, Silicon University Model United Nations 2027',
  photo: getSecretariatPhoto('Adarsh Agrawalla'),
}

// Section 4 — Core Secretariat Testimonials (all 7 real members; NO fabricated quotes)
export const testimonials = [
  {
    id: 'digdarshan',
    roman: 'I',
    name: 'Digdarshan Mohanty',
    role: 'Advisor',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/digdarshan-mohanty.jpg',
    isPlaceholder: true,
    quote: 'Official statement from the Advisor will be published ahead of the 9th Edition.',
  },
  {
    id: 'adarsh',
    roman: 'II',
    name: 'Adarsh Agrawalla',
    role: 'Secretary General',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/adarsh-agrawalla.jpg',
    isPlaceholder: true,
    quote: 'Official reflection from the Secretary General will be published shortly.',
  },
  {
    id: 'pratyush',
    roman: 'III',
    name: 'Pratyush Mohanty',
    role: 'Deputy Secretary General',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/pratyush-mohanty.jpg',
    isPlaceholder: true,
    quote: 'Official statement from the Deputy Secretary General will be published shortly.',
  },
  {
    id: 'nishan',
    roman: 'IV',
    name: 'Nishan Mishra',
    role: 'Director General',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/nishan-mishra.jpg',
    isPlaceholder: true,
    quote: 'Official statement from the Director General will be published shortly.',
  },
  {
    id: 'abhipsa',
    roman: 'V',
    name: "Abhipsa Mohanty",
    role: "Chargé d'Affaires",
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/abhipsa-mohanty.jpg',
    isPlaceholder: true,
    quote: "Official statement from the Chargé d'Affaires will be published shortly.",
  },
  {
    id: 'sanjana',
    roman: 'VI',
    name: 'Sanjana Mohanta',
    role: 'Chef des Affaires',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/sanjana-mohanta.jpg',
    isPlaceholder: true,
    quote: 'Official statement from the Chef des Affaires will be published shortly.',
  },
  {
    id: 'ch-tanisha',
    roman: 'VII',
    name: 'CH Tanisha',
    role: 'Director, OIOS',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '/secretariat/ch-tanisha.jpg',
    isPlaceholder: true,
    quote: 'Official statement from the Director, OIOS will be published shortly.',
  },
]

// Section 5 — All 5 Official Committees (verbatim brochure text + released official agendas)
export const committees = [
  {
    id: 'ipc',
    roman: 'I',
    abbr: 'IPC',
    name: 'International Press Corps',
    tagline: 'Journalism, scrutiny and responsible public communication',
    description:
      'The International Press Corps (IPC) serves as the independent media body of the conference, responsible for reporting, analysis and dissemination of accurate, balanced and timely information. It upholds the principles of press freedom, editorial integrity and informed public dialogue on global issues.',
    focusTags: ['Journalism', 'Editorial Integrity', 'Press Freedom'],
    agenda: null,
    agendaStatus: 'Press Mandate Forthcoming',
    studyGuideStatus: 'Forthcoming',
    agendaUrl: '',
    studyGuideUrl: '',
  },
  {
    id: 'uncsw',
    roman: 'II',
    abbr: 'UNCSW',
    name: 'United Nations Commission on the Status of Women',
    tagline: 'A global inter-governmental commission advancing gender equality',
    description:
      "The United Nations Commission on the Status of Women (UNCSW) is a global inter-governmental body dedicated to promoting gender equality and the empowerment of women and girls. It provides a key platform for policy dialogue, review of progress and the development of concrete actions to advance women's rights worldwide.",
    focusTags: ['Gender Equality', 'Policy Dialogue', 'Global Rights'],
    agenda:
      'Ensuring and Strengthening Access to Justice for All Women and Girls: Eliminating Discriminatory Laws and Structural Legal Barriers',
    agendaStatus: 'Released',
    studyGuideStatus: 'Forthcoming',
    agendaUrl: '',
    studyGuideUrl: '',
  },
  {
    id: 'unga',
    roman: 'III',
    abbr: 'UNGA Plenary',
    name: 'United Nations General Assembly Plenary',
    tagline: 'Addressing global challenges through collective action',
    description:
      "The United Nations General Assembly Plenary is the main deliberative, policy-making and representative organ of the United Nations, providing a unique forum for all Member States to discuss a broad range of global issues, share perspectives and develop collective solutions to the world's most pressing challenges.",
    focusTags: ['Multilateralism', 'Member States', 'Global Policy'],
    agenda:
      'Question of Equitable Representation on and Increase in the Membership of the Security Council, Veto Accountability, and Revitalization of the General Assembly',
    agendaStatus: 'Released',
    studyGuideStatus: 'Forthcoming',
    agendaUrl: '',
    studyGuideUrl: '',
  },
  {
    id: 'irena',
    roman: 'IV',
    abbr: 'IRENA',
    name: 'International Renewable Energy Agency',
    tagline: 'Advancing a sustainable and inclusive energy future',
    description:
      'The International Renewable Energy Agency is an inter-governmental organization that supports countries in their transition to a sustainable energy future, promotes the wider adoption of renewable energy and facilitates international cooperation to accelerate the global clean energy transition.',
    focusTags: ['Clean Energy', 'Sustainability', 'Energy Transition'],
    agenda:
      'Enhancing Energy Security and Transition Resilience Through Variable Renewable Integration, Grid Modernization, and Diversified Critical Mineral Supply Chains',
    agendaStatus: 'Released',
    studyGuideStatus: 'Forthcoming',
    agendaUrl: '',
    studyGuideUrl: '',
  },
  {
    id: 'g20',
    roman: 'V',
    abbr: 'G20',
    name: 'Group of Twenty',
    tagline: 'Global cooperation for a stronger, more inclusive tomorrow',
    description:
      'The Group of Twenty (G20) is a premier forum for international economic cooperation, bringing together the world’s major developed and emerging economies to address key global challenges. The G20 works to build a stronger, more stable, and inclusive global economy by promoting sustainable growth, financial stability, and equitable development. It provides a platform for dialogue and coordinated action on critical issues such as economic resilience, climate change, energy security, food sustainability, and digital transformation. By fostering collaboration and shared responsibility, the G20 seeks to create a more prosperous and sustainable future for all.',
    focusTags: ['Economic Cooperation', 'Climate & Energy', 'Digital Transformation'],
    agenda:
      'Deliberating on Conflict Resolution and Situations Contributing to the Global Displacement Crisis Arising Post-2025',
    agendaStatus: 'Released',
    studyGuideStatus: 'Forthcoming',
    agendaUrl: '',
    studyGuideUrl: '',
  },
]

// Section 6 — Executive Board Members (10 confirmed members across 5 committees)
export const ebFilterTabs = ['All', 'IPC', 'UNCSW', 'UNGA Plenary', 'IRENA', 'G20']

export const executiveBoardStats = {
  confirmedMembers: 10,
  committeesCovered: 5,
}

export const executiveBoard = [
  // UNGA Plenary
  {
    id: 'unga-chair',
    name: 'Sarthak Mishra',
    role: 'Chairperson',
    committee: 'UNGA Plenary',
    committeeKey: 'unga-plenary',
    photo: '/eb/sarthak-mishra.jpg',
  },
  // UNCSW
  {
    id: 'uncsw-pres',
    name: 'Namarata Mishra',
    role: 'President',
    committee: 'UNCSW',
    committeeKey: 'uncsw',
    photo: '/eb/namarata-mishra.jpg',
  },
  {
    id: 'uncsw-vp',
    name: 'Abhirupak Chattopadhyay',
    role: 'Vice-President',
    committee: 'UNCSW',
    committeeKey: 'uncsw',
    photo: '/eb/abhirupak-chattopadhyay.jpg',
  },
  {
    id: 'uncsw-rapp',
    name: 'Piyush Swain',
    role: 'Rapporteur',
    committee: 'UNCSW',
    committeeKey: 'uncsw',
    photo: '/eb/piyush-swain.jpg',
  },
  // IRENA
  {
    id: 'irena-pres',
    name: 'Devnandan Mahapatra',
    role: 'President',
    committee: 'IRENA',
    committeeKey: 'irena',
    photo: '/eb/devnandan-mahapatra.jpg',
  },
  {
    id: 'irena-copres',
    name: 'Samresh Mahapatra',
    role: 'Co-President',
    committee: 'IRENA',
    committeeKey: 'irena',
    photo: '/eb/samresh-mahapatra.jpg',
  },
  // G20
  {
    id: 'g20-pres',
    name: 'Aditya Kiran',
    role: 'President',
    committee: 'G20',
    committeeKey: 'g20',
    photo: '/eb/aditya-kiran.jpg',
  },
  {
    id: 'g20-vp',
    name: 'Abhisek Khuntia',
    role: 'Vice-President',
    committee: 'G20',
    committeeKey: 'g20',
    photo: '/eb/abhisek-khuntia.jpg',
  },
  // IPC
  {
    id: 'ipc-eic',
    name: 'Arunav Hazarika',
    role: 'Editor-in-Chief (EIC)',
    committee: 'IPC',
    committeeKey: 'ipc',
    photo: '/eb/arunav-hazarika.jpg',
  },
  {
    id: 'ipc-pic',
    name: 'Anish Aniket',
    role: 'Photographer-in-Chief',
    committee: 'IPC',
    committeeKey: 'ipc',
    photo: '/eb/anish-aniket.jpg',
  },
]

// Section 7 — The Secretariat (39 unique members, 45 total role assignments, 7 departments)
export const secretariatStats = {
  uniqueMembers: 39,
  totalRoles: 45,
  departments: 7,
}

export const coreSecretariatLead = [
  {
    id: 'digdarshan',
    roman: 'I',
    name: 'Digdarshan Mohanty',
    role: 'Advisor',
    phone: '+91 8144523394',
    tel: 'tel:+918144523394',
    photo: getSecretariatPhoto('Digdarshan Mohanty'),
  },
  {
    id: 'adarsh',
    roman: 'II',
    name: 'Adarsh Agrawalla',
    role: 'Secretary General',
    phone: '+91 7848023993',
    tel: 'tel:+917848023993',
    photo: getSecretariatPhoto('Adarsh Agrawalla'),
  },
  {
    id: 'pratyush',
    roman: 'III',
    name: 'Pratyush Mohanty',
    role: 'Deputy Secretary General',
    phone: '+91 8144112398',
    tel: 'tel:+918144112398',
    photo: getSecretariatPhoto('Pratyush Mohanty'),
  },
]

// Backwards-compatible alias used by ContactFooterSection
export const coreSecretariat = coreSecretariatLead

export const coreSecretariatExecutive = [
  { name: 'Nishan Mishra', role: 'Director General', photo: getSecretariatPhoto('Nishan Mishra') },
  { name: 'Abhipsa Mohanty', role: "Chargé d'Affaires", photo: getSecretariatPhoto('Abhipsa Mohanty') },
  { name: 'Sanjana Mohanta', role: 'Chef des Affaires', photo: getSecretariatPhoto('Sanjana Mohanta') },
  { name: 'CH Tanisha', role: 'Director, OIOS', photo: getSecretariatPhoto('CH Tanisha') },
]

export const financeOffice = [
  { name: 'Adyasha Panda', role: 'Auditor', photo: getSecretariatPhoto('Adyasha Panda') },
  { name: 'Archit Pati', role: 'Associate Auditor', note: 'Also Logistics', photo: getSecretariatPhoto('Archit Pati') },
]

const rawDepartments = [
  {
    roman: 'I',
    name: 'Design & Tech',
    usg: [],
    directors: [
      { name: 'Shreya Sahu', tag: 'Tech' },
      { name: 'Anjali Panigrahi', tag: 'Design' },
    ],
    deputyDirectors: [
      { name: 'Pratikshya Paramita', tag: 'Design', note: 'Also Hospitality' },
      { name: 'Tejaswini Dash', tag: 'Design', note: 'Also Hospitality' },
      { name: 'Utkarsh', tag: 'Design' },
      { name: 'Titiksha Sahu', tag: 'Tech', note: 'Also Hospitality' },
    ],
  },
  {
    roman: 'II',
    name: 'Delegate Affairs',
    usg: [{ name: 'Anushka Sahu' }],
    directors: [
      { name: 'Priyanshu Das' },
      { name: 'Aditi Pandey' },
    ],
    deputyDirectors: [
      { name: 'Dhanurjaya Jena' },
      { name: 'Adyasha Anuska Sahu' },
      { name: 'Suvankshya Nayak', note: 'Also Hospitality' },
      { name: 'Prishita Sahoo', note: 'Also Drafting' },
    ],
  },
  {
    roman: 'III',
    name: 'PR & Content',
    usg: [{ name: 'Anurag Mohanty' }],
    directors: [
      { name: 'Debanshi Swain', tag: 'PR' },
      { name: 'Samparna Routray', tag: 'Content' },
    ],
    deputyDirectors: [
      { name: 'Diptesh Ku. Maharaj' },
      { name: 'Ashutosh Dalai', tag: 'Video · SSMC' },
      { name: 'Pratyush Bebabrata', tag: 'Video' },
    ],
  },
  {
    roman: 'IV',
    name: 'Sponsorship',
    usg: [{ name: 'Aryan Panda' }],
    directors: [{ name: 'Saphalya Mohanty' }],
    deputyDirectors: [{ name: 'Aryaman Das' }],
  },
  {
    roman: 'V',
    name: 'Hospitality',
    usg: [{ name: 'Muskan Padhiary' }],
    directors: [],
    deputyDirectors: [
      { name: 'Pratikshya Paramita', note: 'Also Design & Tech' },
      { name: 'Suvankshya Nayak', tag: 'EB', note: 'Also Delegate Affairs' },
      { name: 'Tejaswini Dash', note: 'Also Design & Tech' },
      { name: 'Titiksha Sahu', note: 'Also Design & Tech' },
    ],
  },
  {
    roman: 'VI',
    name: 'Logistics',
    usg: [{ name: 'Nishit Ram' }],
    directors: [{ name: 'Amit Mohanty' }],
    deputyDirectors: [
      { name: 'Archit Pati', note: 'Also Finance' },
      { name: 'Satyam Pattnaik' },
      { name: 'Subhendu Gupta' },
    ],
  },
  {
    roman: 'VII',
    name: 'Drafting',
    usg: [{ name: 'Mayank Mohapatra' }],
    directors: [
      { name: 'Swoyamshree Mohanty' },
      { name: 'Ajay Sinha' },
    ],
    deputyDirectors: [{ name: 'Prishita Sahoo', note: 'Also Delegate Affairs' }],
  },
]

const withPhoto = (member) => ({ ...member, photo: getSecretariatPhoto(member.name) })

export const secretariatDepartments = rawDepartments.map((dept) => ({
  ...dept,
  usg: dept.usg.map(withPhoto),
  directors: dept.directors.map(withPhoto),
  deputyDirectors: dept.deputyDirectors.map(withPhoto),
}))

/** Collects every Secretariat role held by a member (supports dual-role ID modal display). */
export function getMemberRoles(name) {
  const roles = []
  for (const m of coreSecretariatLead) {
    if (m.name === name) roles.push(`${m.role} · Principal Officers`)
  }
  for (const m of coreSecretariatExecutive) {
    if (m.name === name) roles.push(`${m.role} · Core Secretariat`)
  }
  for (const m of financeOffice) {
    if (m.name === name) roles.push(`${m.role} · Office of Finance`)
  }
  for (const dept of secretariatDepartments) {
    for (const m of dept.usg) {
      if (m.name === name) roles.push(`USG${m.tag ? ` (${m.tag})` : ''} · ${dept.name}`)
    }
    for (const m of dept.directors) {
      if (m.name === name) roles.push(`Director${m.tag ? ` (${m.tag})` : ''} · ${dept.name}`)
    }
    for (const m of dept.deputyDirectors) {
      if (m.name === name) roles.push(`Deputy Dir.${m.tag ? ` (${m.tag})` : ''} · ${dept.name}`)
    }
  }
  return roles
}

// Section 8 — Previous Sponsors (NO invented brands; drop SVG/PNG logos in public/sponsors/)
export const sponsorTiers = [
  {
    tier: 'Title Partner',
    slots: [{ name: 'Title Partner Slot', logo: '', isPlaceholder: true }],
  },
  {
    tier: 'Associate Partner',
    slots: [
      { name: 'Associate Partner I', logo: '', isPlaceholder: true },
      { name: 'Associate Partner II', logo: '', isPlaceholder: true },
    ],
  },
  {
    tier: 'Ecosystem & Youth Partners',
    slots: [
      { name: 'Ecosystem Partner I', logo: '', isPlaceholder: true },
      { name: 'Ecosystem Partner II', logo: '', isPlaceholder: true },
      { name: 'Youth Partner', logo: '', isPlaceholder: true },
    ],
  },
  {
    tier: 'Media & Community Partners',
    slots: [
      { name: 'Media Partner', logo: '', isPlaceholder: true },
      { name: 'Community Partner', logo: '', isPlaceholder: true },
    ],
  },
]

export const marqueeLabels = [
  'Title Partner',
  'Associate Partner',
  'Ecosystem Partner',
  'Youth Partner',
  'Media Partner',
  'Community Partner',
  'Hospitality Partner',
  'Academic Partner',
]

// Section 9 — Gallery (drop real photos in public/gallery/ and update src)
export const galleryCategories = ['All', 'Committee Sessions', 'Awards & Closing', 'Campus & Team']

export const galleryItems = [
  {
    id: 'g-01',
    src: '/gallery/session-01.jpg',
    fallbackSrc: '/hero-poster.jpg',
    alt: 'Morning arrival along the diplomatic boulevard',
    caption: 'Opening Morning — Processional Light',
    edition: 'Archival Preview • IX',
    category: 'Campus & Team',
    aspect: 'aspect-[4/3]',
    column: 0,
  },
  {
    id: 'g-02',
    src: '/gallery/session-02.jpg',
    fallbackSrc: '/chapter-2.jpg',
    alt: 'Ceremonial banners welcoming delegates',
    caption: 'Assembly Approach — Banners at Noon',
    edition: 'Archival Preview • IX',
    category: 'Committee Sessions',
    aspect: 'aspect-[3/4]',
    column: 1,
  },
  {
    id: 'g-03',
    src: '/gallery/session-03.jpg',
    fallbackSrc: '/chapter-3.jpg',
    alt: 'Golden hour outside the main secretariat hall',
    caption: 'The Secretariat Facade — Afternoon Recess',
    edition: 'Archival Preview • IX',
    category: 'Campus & Team',
    aspect: 'aspect-[4/5]',
    column: 2,
  },
  {
    id: 'g-04',
    src: '/gallery/session-04.jpg',
    fallbackSrc: '/chapter-4.jpg',
    alt: 'Illuminated hall entrance during twilight closing',
    caption: 'Twilight Closing — Awards Evening',
    edition: 'Archival Preview • IX',
    category: 'Awards & Closing',
    aspect: 'aspect-[16/10]',
    column: 0,
  },
  {
    id: 'g-05',
    src: '/gallery/session-05.jpg',
    fallbackSrc: '/hero-poster.jpg',
    alt: 'Delegates preparing for committee deliberation',
    caption: 'Plenary Discourse — Roll Call & GSL',
    edition: 'Archival Preview • IX',
    category: 'Committee Sessions',
    aspect: 'aspect-[4/3]',
    column: 1,
  },
  {
    id: 'g-06',
    src: '/gallery/session-06.jpg',
    fallbackSrc: '/chapter-4.jpg',
    alt: 'Closing ceremony evening at the university',
    caption: 'Resolution & Recognition — Dusk',
    edition: 'Archival Preview • IX',
    category: 'Awards & Closing',
    aspect: 'aspect-[4/5]',
    column: 2,
  },
]

// Section 10 — Conference FAQs & Official Delegate Guidelines (verbatim brochure rules)
export const faqs = [
  {
    id: 'when-where',
    q: 'When and where is SUMUN 2027?',
    a: '29–30 January 2027 at Silicon University, Bhubaneswar, Odisha.',
  },
  {
    id: 'eligibility',
    q: 'Who is eligible to participate?',
    a: 'Open to all without any eligibility constraints (both first-time and experienced MUN delegates welcome).',
  },
  {
    id: 'fees',
    q: 'What are the registration fees?',
    a: 'Single Delegation: ₹1,300 | Double Delegation: ₹2,600.',
  },
  {
    id: 'inclusions',
    q: 'What is included with registration?',
    a: 'Official Delegate Kit, hospitality (comfortable accommodation, meals, and local transportation), experienced Executive Board, recognition & cash awards for outstanding delegates, and official certificates of participation.',
  },
  {
    id: 'committees-list',
    q: 'Which committees are part of the 9th Edition?',
    a: 'IPC, UNCSW, UNGA Plenary, IRENA, and G20.',
  },
  {
    id: 'guides',
    q: 'When will background guides and committee portfolios be released?',
    a: 'Updated dynamically on the website and via official communication channels after allotment.',
  },
]

export const delegateGuidelines = [
  {
    num: '01',
    text: 'Register on time and carry your delegate pass at all times within the conference venue.',
  },
  {
    num: '02',
    text: 'Be respectful and considerate in all interactions with fellow delegates, speakers, and staff.',
  },
  {
    num: '03',
    text: 'Follow the conference schedule and be punctual for all sessions, meetings, and social events.',
  },
  {
    num: '04',
    text: 'Keep your mobile devices on silent during formal sessions.',
  },
  {
    num: '05',
    text: 'Refrain from recording, photographing, or live streaming sessions unless authorised.',
  },
  {
    num: '06',
    text: 'Engage in constructive and inclusive discussions, valuing diverse perspectives and experiences.',
  },
  {
    num: '07',
    text: "Adhere to the venue's health, safety, and security procedures at all times.",
  },
  {
    num: '08',
    text: 'For any assistance, please approach a member of the conference staff.',
  },
]
