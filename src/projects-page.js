import { CATEGORIES, PROJECTS } from './data/portfolio.js';
import { mount } from './render/html.js';
import { renderProjectsPage, wireFilters, wireProjectWindow } from './render/projects.js';
import { boot } from './chrome.js';

const root = mount('projects-mount', renderProjectsPage(PROJECTS, CATEGORIES));
document.getElementById('projects-count').textContent = `${PROJECTS.length} FOLDERS`;

wireFilters(root);
wireProjectWindow(root, document.getElementById('project-window'), PROJECTS);
boot('projects');
