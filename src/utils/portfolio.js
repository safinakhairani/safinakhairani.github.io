export function getProjectYear(year) {
	return Number(year.split('—').pop().trim());
}

export function sortProjectsNewestFirst(projects) {
	return [...projects].sort((a, b) => getProjectYear(b.year) - getProjectYear(a.year));
}

export function getLocalizedProjects(projects, translations = {}) {
	return projects.map((project) => ({ ...project, ...(translations[project.number] ?? {}) }));
}
