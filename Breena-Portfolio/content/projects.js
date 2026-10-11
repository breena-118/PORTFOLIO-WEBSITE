import { allProjects } from './portfolio.js';
// Only verified public repositories are sent to the GitHub metadata service.
export const projects = allProjects.filter((project) => project.repository);
