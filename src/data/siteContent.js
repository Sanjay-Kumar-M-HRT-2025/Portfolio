// Copy shown on the website. Résumé content lives in portfolioData.js.

const sticker = (name) => `/images/stickers/sk-${name}.webp`;

const INK = '#17130f';
const PAPER = '#ffffff';

export const DEFAULT_MOOD = {
  id: 'main',
  src: sticker('main'),
  flood: '#ffb800',
  ink: INK,
};

export const MOODS = [
  { id: 'veera', meaning: 'courage', flood: '#f77f2e', ink: INK },
  { id: 'hasya', meaning: 'laughter', flood: '#ff9dba', ink: INK },
  { id: 'adbhuta', meaning: 'wonder', flood: '#62c6f5', ink: INK },
  { id: 'krodha', meaning: 'anger', flood: '#f0564a', ink: INK },
  { id: 'shringara', meaning: 'love', flood: '#3dbb85', ink: INK },
  { id: 'karuna', meaning: 'compassion', flood: '#a9b5c2', ink: INK },
  { id: 'bhayanaka', meaning: 'fear', flood: '#3a2f5c', ink: PAPER },
  { id: 'bibhatsa', meaning: 'disgust', flood: '#a9be3a', ink: INK },
  { id: 'shanta', meaning: 'peace', flood: '#cfe3f5', ink: INK },
].map((mood) => ({ ...mood, src: sticker(mood.id) }));

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Say Something' },
];

export const GOLDIS = {
  name: 'Goldis',
  period: 'June 2025 to now',
  intro:
    'Software for jewellery companies, from the first design to the sale. I own the front end of all four apps.',
  parts: [
    ['Design Studio', 'An image editor for designs, and a view that puts two designs side by side.'],
    ['Product Bank', 'The design catalogue and DRC reports, with filters and tables fed by the API.'],
    ['Admin', 'Roles, access and master settings.'],
    ['Sales', 'The screens the sales team works in.'],
  ],
  stack: 'React, TypeScript, Vite, Tailwind CSS, NestJS, Prisma, PostgreSQL',
};

export const BOOKWEDGO = {
  name: 'BookWedGo',
  period: 'May to July 2026',
  intro:
    'A CRM for a wedding venue marketplace. I built a clickable prototype first. Once the client approved it, I led the front end through to production.',
  parts: [
    ['Prototype', 'Built from scratch, so the client could try the workflow before approving it.'],
    ['Leads', 'Venue enquiries, their status, and when to follow up.'],
  ],
  stack: 'React, TypeScript, Vite, Tailwind CSS, Express, Prisma, MySQL',
};

export const OTHER_PROJECTS = [
  {
    name: 'Payroll Management',
    icon: 'payroll',
    kind: 'Web app',
    year: '2025',
    text: 'Employee records, deductions and salary runs in one place instead of scattered spreadsheets. I built the React dashboard, the Express API and the database.',
    stack: 'React, Node.js, Express, MongoDB',
  },
  {
    name: 'Material Service Tracker',
    icon: 'tracker',
    kind: 'Mobile app',
    year: '2024',
    text: 'Field teams use their phones to see where material is, who owns a task and which issues are still open.',
    stack: 'React Native, Node.js, Express, MongoDB',
  },
  {
    name: 'Crop Yield Prediction',
    icon: 'crop',
    kind: 'Machine learning',
    year: '2024',
    text: 'Enter the growing conditions in a web form and a trained model predicts the yield. A college project, built as a working prototype.',
    stack: 'Python, Django',
  },
  {
    name: 'My first portfolio',
    icon: 'website',
    kind: 'Website',
    year: '2023',
    text: 'The site before this one, written by hand with plain HTML, CSS and JavaScript.',
    stack: 'HTML, CSS, JavaScript, Bootstrap',
  },
];

export const SKILLS = [
  {
    label: 'Front end',
    items: [
      ['React', 'Every app on this page except the crop predictor and my first portfolio'],
      ['TypeScript', 'Goldis and BookWedGo'],
      ['JavaScript', 'Everything before TypeScript, and still most days'],
      ['Tailwind CSS', 'Goldis, BookWedGo and this site'],
      ['shadcn/ui', 'Goldis and BookWedGo'],
      ['Vite', 'Goldis, BookWedGo and this site'],
      ['React Native', 'Material Service Tracker'],
    ],
  },
  {
    label: 'Back end',
    items: [
      ['Node.js', 'Goldis, BookWedGo, Payroll and Material Tracker'],
      ['Express', 'BookWedGo, Payroll and Material Tracker'],
      ['NestJS', 'Goldis'],
      ['Prisma', 'Goldis and BookWedGo'],
      ['Django', 'Crop Yield Prediction'],
    ],
  },
  {
    label: 'Data',
    items: [
      ['PostgreSQL', 'Goldis'],
      ['MySQL', 'BookWedGo'],
      ['MongoDB', 'Payroll and Material Tracker'],
      ['Firebase', 'Smaller builds'],
    ],
  },
];
