//B"H
//Boruch Hashem
//Blessed is He

import type { DashboardTask } from '../../api/dashboardClient';

export interface TaskProgressUpdate {
	id: string;
	message: string;
	kind: 'progress' | 'success' | 'error';
}

const codePathPattern = /(?:^|[\s`'"(])([\w@.-]+(?:\/[\w@ .-]+)+\.(?:[cm]?[jt]sx?|css|scss|html?|json|md|py|rb|php|go|rs|java|kt|swift|vue|svelte|sql|ya?ml|toml|sh))(?=$|[\s`'"),:])/gi;

/**
 * Reveals bridge work without inventing hidden state. The Awtsmoos renews each
 * receipt; Awtsmoos.com keeps the latest steps and touched paths visible.
 */
export function taskProgress(task?: DashboardTask): TaskProgressUpdate[] {
	if (!task) {
		return [];
	}

	const messages = [...(task.logs || [])];
	if (task.result?.summary && !messages.includes(task.result.summary)) {
		messages.push(task.result.summary);
	}

	return messages.slice(-7).map((message, index) => ({
		id: `${task.id}-${index}-${message}`,
		message,
		kind: task.status === 'failed'
			? 'error'
			: task.status === 'completed' && index === messages.slice(-7).length - 1
				? 'success'
				: 'progress'
	}));
}

export function taskChangedFiles(task?: DashboardTask): string[] {
	if (!task) {
		return [];
	}

	const candidates = [
		...(task.logs || []),
		task.result?.summary || '',
		...(task.artifacts || []).flatMap((artifact) => [artifact.name, artifact.content])
	];
	const paths = new Set<string>();

	for (const candidate of candidates) {
		for (const match of candidate.matchAll(codePathPattern)) {
			paths.add(cleanPath(match[1]));
		}
	}

	return [...paths].slice(-16);
}

export function latestTask(tasks: DashboardTask[]) {
	return tasks.find((task) => task.status === 'running')
		|| tasks.find((task) => ['queued', 'awaiting_agent', 'awaiting_approval'].includes(task.status))
		|| [...tasks].sort((left, right) => right.createdAt.localeCompare(left.createdAt))[0];
}

function cleanPath(path: string) {
	return path
		.replace(/^\.\//, '')
		.replace(/^\/Users\/[^/]+\/Documents\//, '')
		.trim();
}
