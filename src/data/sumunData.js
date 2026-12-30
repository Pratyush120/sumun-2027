// ============================================================
// SUMUN 2027 — Single Source of Truth Data Module
// Update links, portraits, bios, sponsors, and gallery items here.
// ============================================================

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

// Section 1 — Hero 4 alternating chapters (verified stills in /public/)
export const heroChapters = [
  {
    numeral: 'I',
    name: 'SUMUN 2027',
    eyebrow: 'Silicon University • Bhubaneswar',
    headlineParts: [
      { text: 'MODEL UNITED', italic: false },
      { text: 'Nations', italic: true },
      { text: '2027', italic: true, year: true },
    ],
    sub: '9th Edition • 29–30 January 2027. Revolution Through Resolution.',
    ctaLabel: 'Register Now',
    ctaAction: { type: 'register' },
    still: '/hero-poster.jpg',
  },
  {
    numeral: 'II',
    name: 'The Chambers',
    eyebrow: 'Five Committees. One Voice.',
    headlineParts: [
      { text: 'THE', italic: false },
      { text: 'Chambers', italic: true },
    ],
    sub: 'UNGA Plenary • UNCSW • G20 • IRENA • IPC — diplomacy meets rigorous policy.',
    ctaLabel: 'Explore Committees',
    ctaAction: { type: 'scroll', target: '#committees' },
    still: '/chapter-2.jpg',
  },
  {
    numeral: 'III',
    name: 'The Secretariat',
    eyebrow: 'Silicon Meta Academics Cell',
    headlineParts: [
      { text: 'THE', italic: false },
      { text: 'Secretariat', italic: true },
    ],
    sub: 'Two days of dialogue, scrutiny, and lasting community in Bhubaneswar.',
    ctaLabel: 'Meet the Secretariat',
    ctaAction: { type: 'scroll', target: '#secretariat' },
    still: '/chapter-3.jpg',
  },
  {
    numeral: 'IV',
    name: 'Take Your Seat',
    eyebrow: '29–30 January 2027',
    headlineParts: [
      { text: 'TAKE YOUR', italic: false },
      { text: 'Seat', italic: true },
    ],
    sub: 'Open to all without eligibility constraints. Single ₹1,300 • Double ₹2,600.',
    ctaLabel: 'View Registration Details',
    ctaAction: { type: 'register' },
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
  photo: '', // Drop path e.g. '/team/adarsh-agrawalla.jpg'
}

// Section 4 — Core Secretariat Testimonials (NO fabricated quotes; replace when finalised)
export const testimonials = [
  {
    id: 'digdarshan',
    roman: 'I',
    name: 'Digdarshan Mohanty',
    role: 'Advisor',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '', // Drop path e.g. '/team/digdarshan-mohanty.jpg'
    isPlaceholder: true,
    quote: 'Official statement from the Advisor will be published ahead of the 9th Edition.',
  },
  {
    id: 'adarsh',
    roman: 'II',
    name: 'Adarsh Agrawalla',
    role: 'Secretary General',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '', // Drop path e.g. '/team/adarsh-agrawalla.jpg'
    isPlaceholder: true,
    quote: 'Official reflection from the Secretary General will be published shortly.',
  },
  {
    id: 'pratyush',
    roman: 'III',
    name: 'Pratyush Mohanty',
    role: 'Deputy Secretary General',
    edition: 'SUMUN 2027 • 9th Edition',
    photo: '', // Drop path e.g. '/team/pratyush-mohanty.jpg'
    isPlaceholder: true,
    quote: 'Official statement from the Deputy Secretary General will be published shortly.',
  },
  {
    id: 'core-slot',
    roman: 'IV',
    name: 'Core Secretariat',
    role: 'Editorial Note',
    edition: 'Silicon Meta Academics Cell',
    photo: '',
    isPlaceholder: true,
    quote: 'Additional perspectives from the Core Secretariat will be added as announcements go live.',
  },
]

// Section 5 — All 5 Official Committees (verbatim brochure text)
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
    agendaStatus: 'Coming Soon',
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
    agendaStatus: 'Coming Soon',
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
    agendaStatus: 'Coming Soon',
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
    agendaStatus: 'Coming Soon',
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
    agendaStatus: 'Coming Soon',
    agendaUrl: '',
    studyGuideUrl: '',
  },
]

// Section 6 — Executive Board Members (structured reveal slots — NO fabricated names)
export const ebFilterTabs = ['All', 'IPC', 'UNCSW', 'UNGA Plenary', 'IRENA', 'G20']

export const executiveBoard = [
  {
    id: 'ipc-eic',
    committee: 'IPC',
    role: 'Editor-in-Chief',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'ipc-head',
    committee: 'IPC',
    role: 'Head of Photography',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'uncsw-chair',
    committee: 'UNCSW',
    role: 'Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'uncsw-vc',
    committee: 'UNCSW',
    role: 'Vice-Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'unga-chair',
    committee: 'UNGA Plenary',
    role: 'Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'unga-vc',
    committee: 'UNGA Plenary',
    role: 'Vice-Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'irena-chair',
    committee: 'IRENA',
    role: 'Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'irena-rapp',
    committee: 'IRENA',
    role: 'Rapporteur',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'g20-chair',
    committee: 'G20',
    role: 'Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
  {
    id: 'g20-vc',
    committee: 'G20',
    role: 'Vice-Chairperson',
    name: 'Executive Board Reveal',
    bio: 'Official announcement releasing soon ahead of committee allotments.',
    photo: '',
    isPlaceholder: true,
  },
]

// Section 7 — The Secretariat (Tier 1 confirmed from brochure; Tier 2 ready to populate)
export const coreSecretariat = [
  {
    id: 'digdarshan',
    roman: 'I',
    name: 'Digdarshan Mohanty',
    role: 'Advisor',
    phone: '+91 8144523394',
    tel: 'tel:+918144523394',
    photo: '', // e.g. '/team/digdarshan-mohanty.jpg'
  },
  {
    id: 'adarsh',
    roman: 'II',
    name: 'Adarsh Agrawalla',
    role: 'Secretary General',
    phone: '+91 7848023993',
    tel: 'tel:+917848023993',
    photo: '', // e.g. '/team/adarsh-agrawalla.jpg'
  },
  {
    id: 'pratyush',
    roman: 'III',
    name: 'Pratyush Mohanty',
    role: 'Deputy Secretary General',
    phone: '+91 8144112398',
    tel: 'tel:+918144112398',
    photo: '', // e.g. '/team/pratyush-mohanty.jpg'
  },
]

export const secretariatDepartments = [
  {
    id: 'delegate-affairs',
    num: '01',
    department: 'Delegate Affairs',
    lead: 'Announcement Pending',
    members: 'Allotments, country matrices & delegate support desk',
  },
  {
    id: 'pr-outreach',
    num: '02',
    department: 'Public Relations & Outreach',
    lead: 'Announcement Pending',
    members: 'Institutional delegations, media liaison & collaborations',
  },
  {
    id: 'logistics-ops',
    num: '03',
    department: 'Logistics & Operations',
    lead: 'Announcement Pending',
    members: 'Committee halls, dais setup & conference scheduling',
  },
  {
    id: 'design-media',
    num: '04',
    department: 'Design & Media',
    lead: 'Announcement Pending',
    members: 'Visual identity, editorial press & archival coverage',
  },
  {
    id: 'finance-sponsorship',
    num: '05',
    department: 'Finance & Sponsorship',
    lead: 'Announcement Pending',
    members: 'Partner relations, budgeting & awards stewardship',
  },
  {
    id: 'hospitality',
    num: '06',
    department: 'Hospitality',
    lead: 'Announcement Pending',
    members: 'Accommodation, catering & local campus transport',
  },
]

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
