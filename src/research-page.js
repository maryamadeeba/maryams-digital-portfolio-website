import { COURSE_GROUPS, PROJECTS, RESEARCH } from './data/portfolio.js';
import { allCourseNames, buildCourseUsage } from './courses.js';
import { mount } from './render/html.js';
import { renderCoursework, renderResearch, wireCoursework } from './render/sections.js';
import { boot } from './chrome.js';

mount('research-mount', renderResearch(RESEARCH));
const courseRoot = mount('coursework-mount', renderCoursework(COURSE_GROUPS, buildCourseUsage(PROJECTS, RESEARCH)));
document.getElementById('course-count').textContent = `${allCourseNames(COURSE_GROUPS).length} COURSES`;

/* "uses → Linear Algebra" links land here as #course-…; open that course. */
const openCourse = wireCoursework(courseRoot);
const courseFromHash = (hash) => (hash.startsWith('#course-') ? hash.slice(1) : null);
document.addEventListener('click', (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href*="#course-"]') : null;
  if (!a) return;
  // Same-page clicks on the same hash don't fire hashchange, so open it here too.
  requestAnimationFrame(() => openCourse(courseFromHash(new URL(a.href).hash)));
});
window.addEventListener('hashchange', () => {
  const id = courseFromHash(location.hash);
  if (id) openCourse(id);
});

boot('research');

const initial = courseFromHash(location.hash);
if (initial) {
  openCourse(initial);
  document.getElementById(initial)?.scrollIntoView({ block: 'center' });
}
