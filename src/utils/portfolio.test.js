import test from 'node:test';
import assert from 'node:assert/strict';
import { getProjectYear, getLocalizedProjects, sortProjectsNewestFirst } from './portfolio.js';

const projects = [
	{ number: '01', year: '2023', title: 'Older project' },
	{ number: '02', year: '2025 — 2026', title: 'Newest project' },
	{ number: '03', year: '2026', title: 'Current project' },
];

test('reads the latest year from a project year range', () => {
	assert.equal(getProjectYear('2025 — 2026'), 2026);
});

test('sorts projects from newest to oldest', () => {
	assert.deepEqual(
		sortProjectsNewestFirst(projects).map((project) => project.title),
		['Newest project', 'Current project', 'Older project'],
	);
});

test('localizes project copy without changing the English source', () => {
	const localized = getLocalizedProjects(projects, {
		'02': { title: 'Proyek terbaru' },
	});

	assert.equal(localized[1].title, 'Proyek terbaru');
	assert.equal(projects[1].title, 'Newest project');
});
