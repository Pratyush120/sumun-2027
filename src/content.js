export const chapters = [
  {
    numeral: 'I',
    name: 'About',
    eyebrow: [
      { text: 'Silicon University' },
      { text: '•' },
      { text: 'Bhubaneswar', italic: true },
    ],
    title: [
      [{ text: 'Silicon' }],
      [{ text: 'University' }],
      [{ text: 'Model', italic: true }, { text: 'United', italic: true }],
      [{ text: 'Nations' }],
    ],
    body: [
      { text: '9th Edition', italic: true },
      { text: ' • 29–30 January ' },
      { text: '2027', year: true },
      { text: '.' },
    ],
    bodySecond: 'Where diplomacy meets perspective.',
    action: 'Register Now',
    panel: 'register',
    still: '/hero-poster.jpg',
  },
  {
    numeral: 'II',
    name: 'Committees',
    eyebrow: [
      { text: 'Five committees.' },
      { text: 'One voice.', italic: true },
    ],
    title: [
      [{ text: 'The' }],
      [{ text: 'Chambers', italic: true }],
    ],
    committeesLine: 'UNGA Plenary • UNCSW • G20 • IRENA • IPC',
    bodySecond: 'Rigorous debate across every table.',
    action: 'Explore Committees',
    panel: 'committees',
    still: '/chapter-2.jpg',
  },
  {
    numeral: 'III',
    name: 'Secretariat',
    eyebrow: [
      { text: 'Meta Academics Cell' },
      { text: '•' },
      { text: 'Bhubaneswar', italic: true },
    ],
    title: [
      [{ text: 'The' }],
      [{ text: 'Secretariat', italic: true }],
    ],
    body: [
      { text: 'Two days of policy, dialogue, and ' },
      { text: 'lasting community', italic: true },
      { text: ' on campus.' },
    ],
    action: 'Meet the Secretariat',
    panel: 'secretariat',
    still: '/chapter-3.jpg',
  },
  {
    numeral: 'IV',
    name: 'Schedule',
    eyebrow: [
      { text: '29–30 January', italic: true },
      { text: '2027', year: true },
      { text: '•' },
      { text: 'Bhubaneswar', italic: true },
    ],
    title: [
      [{ text: 'Take' }, { text: 'Your' }],
      [{ text: 'Seat', italic: true }],
    ],
    body: [
      { text: 'The 9th Edition awaits. Reserve your delegation at ' },
      { text: 'Silicon University', italic: true },
      { text: '.' },
    ],
    action: 'Apply as a Delegate',
    panel: 'register',
    still: '/chapter-4.jpg',
  },
]

export const committees = [
  ['UNGA Plenary', 'United Nations General Assembly Plenary'],
  ['UNCSW', 'United Nations Commission on the Status of Women'],
  ['G20', 'Group of Twenty'],
  ['IRENA', 'International Renewable Energy Agency'],
  ['IPC', 'International Press Corps'],
]

export const registrationForms = [
  { label: 'Siliconites', url: import.meta.env.VITE_SILICONITES_FORM_URL?.trim() },
  { label: 'Non-Siliconites', url: import.meta.env.VITE_NON_SILICONITES_FORM_URL?.trim() },
]
