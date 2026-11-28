/**
 * The system map: the order of nodes in the flowchart and the console line
 * that step() prints for each. Counts come from portfolio.js so they never drift.
 */
import { COURSE_GROUPS, EXPERIENCE, PROJECTS, RESEARCH } from './portfolio.js';
import { projectHref, researchHref } from '../links.js';

const featured = PROJECTS.filter((p) => p.featured);
const courseCount = COURSE_GROUPS.reduce((n, g) => n + g.courses.length, 0);

/** Turns a project title into a snake_case chip label. */
export const snake = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

/**
 * kind: terminal | process | decision.
 * A decision has a `branch` (the "yes" box to its right); the next node is the "no" path.
 */
export const FLOW = [
  { key: 'start', kind: 'terminal', label: 'Start: Maryam', href: '#top', log: '> Start: Maryam. Booting portfolio...' },
  {
    key: 'init',
    kind: 'process',
    href: '#top',
    eyebrow: 'PROCESS · init()',
    title: 'CS grad, 2026',
    text: 'Lahore. Builds predictive models and the full apps around them, from spreadsheet to API to screen.',
    tags: ['data science', 'ML', 'FastAPI'],
    log: '> init(): CS grad 2026, Lahore. Data scientist & ML engineer.',
  },
  {
    key: 'd1',
    kind: 'decision',
    question: 'Needs a model that ships?',
    href: '#projects',
    log: '> if needs_model_that_ships: yes, take the branch',
    branch: {
      key: 'proj',
      eyebrow: `BRANCH · ${PROJECTS.length} projects`,
      title: 'PROJECTS/',
      tone: 'plain',
      chips: [
        ...featured.map((p) => ({ label: snake(p.title), href: projectHref(p.id) })),
        { label: 'ls projects/', href: 'projects.html' },
      ],
      log: `> loaded PROJECTS/ (${PROJECTS.length} projects, ${featured.length} featured)`,
    },
  },
  {
    key: 'd2',
    kind: 'decision',
    question: 'Want to see how I think?',
    href: 'research.html',
    log: '> if wants_the_reasoning: open research/',
    branch: {
      key: 'research',
      eyebrow: `BRANCH · ${RESEARCH.length} ${RESEARCH.length === 1 ? 'study' : 'studies'}`,
      title: 'RESEARCH/',
      tone: 'blue',
      chips: [
        ...RESEARCH.map((r) => ({ label: snake(r.title.split(':')[0]), href: researchHref(r.id) })),
      ],
      log: `> research/: ${RESEARCH.length} ${RESEARCH.length === 1 ? 'pilot' : 'studies'} loaded`,
    },
  },
  {
    key: 'course',
    kind: 'process',
    href: 'research.html#coursework',
    eyebrow: 'PROCESS · coursework.load()',
    title: 'Coursework',
    text: 'Each course links to the projects and research that used it.',
    tags: [`${courseCount} courses`, `${COURSE_GROUPS.length} themes`],
    log: `> coursework.load(): ${courseCount} courses in ${COURSE_GROUPS.length} themes`,
  },
  {
    key: 'exp',
    kind: 'process',
    href: 'about.html#experience',
    eyebrow: 'PROCESS · experience.log',
    title: 'Experience',
    text: 'Marketing analytics, data science, and a gifting brand.',
    tags: [`${EXPERIENCE.length} roles`],
    log: `> experience.log: ${EXPERIENCE.length} roles`,
  },
  {
    key: 'd3',
    kind: 'decision',
    question: 'Wants something handmade?',
    href: 'shop.html',
    log: '> if wants_something_handmade: creative branch',
    branch: {
      key: 'craft',
      eyebrow: 'BRANCH · creative side',
      title: 'Made by hand',
      tone: 'pink',
      chips: [{ label: 'gifts_by_muskurahatt', href: 'shop.html#muskurahatt' }, { label: 'gallery.exe', href: 'shop.html#gallery' }],
      log: '> Gifts by Muskurahatt: made by hand',
    },
  },
  {
    key: 'cert',
    kind: 'process',
    href: 'about.html#certs',
    eyebrow: 'PROCESS · verify()',
    title: 'Certifications',
    text: 'Google Data Analytics, NCST, Aspire Leaders.',
    tags: ['3 records'],
    log: '> verify(): 3 records found',
  },
  {
    key: 'd4',
    kind: 'decision',
    question: 'Got five more minutes?',
    href: 'about.html#life',
    log: '> if got_five_more_minutes: hobbies and cats',
    branch: {
      key: 'life',
      eyebrow: 'BRANCH · the person',
      title: 'Off the clock',
      tone: 'green',
      chips: [
        { label: 'hobbies()', href: 'about.html#hobbies' },
        { label: 'pets[3]', href: 'about.html#cats' },
      ],
      log: '> pets = 3 cats. hobbies loaded.',
    },
  },
  { key: 'end', kind: 'terminal', label: "End: Let's build something", href: '#contact', dark: true, log: "> End: Let's build something. exit 0" },
];

/** Every highlightable node in reading order (a decision is followed by its branch). */
export const STEPS = FLOW.flatMap((n) => (n.branch ? [n, n.branch] : [n]));
