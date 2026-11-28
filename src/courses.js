/**
 * Links between courses and the work that used them. Built only from
 * `project.connectsTo` and `research.course` / `research.extraCourses`,
 * so the content is edited in one place.
 */
import { courseId, projectHref, researchHref } from './links.js';

export { courseId };

export const allCourseNames = (groups) => groups.flatMap((g) => g.courses.map((c) => c.name));

/**
 * @returns {Map<string, {kind: 'project' | 'research', title: string, href: string}[]>}
 */
export function buildCourseUsage(projects, research) {
  /** @type {Map<string, {kind: 'project' | 'research', title: string, href: string}[]>} */
  const usage = new Map();
  const add = (name, entry) => {
    if (!usage.has(name)) usage.set(name, []);
    usage.get(name).push(entry);
  };
  for (const p of projects) {
    for (const name of p.connectsTo) add(name, { kind: 'project', title: p.title, href: projectHref(p.id) });
  }
  for (const r of research) {
    // A pilot that is also a project is listed once, as its project.
    for (const name of [r.course, ...(r.extraCourses || [])]) {
      const list = usage.get(name) || [];
      if (r.projectId && list.some((e) => e.href === projectHref(r.projectId))) continue;
      add(name, { kind: 'research', title: r.title, href: researchHref(r.id) });
    }
  }
  return usage;
}

/** Every course name referenced by content that is not in the course list. */
export function unknownCourses(groups, projects, research) {
  const known = new Set(allCourseNames(groups));
  const used = [
    ...projects.flatMap((p) => p.connectsTo),
    ...research.flatMap((r) => [r.course, ...(r.extraCourses || [])]),
  ];
  return [...new Set(used.filter((n) => !known.has(n)))];
}
