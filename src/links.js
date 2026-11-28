/**
 * Where everything lives. The site has five pages; these helpers are the only
 * place that knows which page a section is on, so moving a section means
 * changing one line here.
 */

export const PAGES = [
  { key: 'home', href: './', label: 'home' },
  { key: 'projects', href: 'projects.html', label: 'projects' },
  { key: 'research', href: 'research.html', label: 'research' },
  { key: 'shop', href: 'shop.html', label: 'handmade' },
  { key: 'about', href: 'about.html', label: 'about' },
];

/** "Probability & Statistics" → "course-probability-and-statistics" */
export const courseId = (name) =>
  'course-' +
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const projectHref = (id) => `projects.html#project-${id}`;
export const researchHref = (id) => `research.html#research-${id}`;
export const courseHref = (name) => `research.html#${courseId(name)}`;
export const contactHref = './#contact';
