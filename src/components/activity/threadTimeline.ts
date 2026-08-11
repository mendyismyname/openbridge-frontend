//B"H
//Boruch Hashem
//Blessed is He

import type { DashboardEntry } from '../../api/dashboardClient';

/**
 * Orders only authoritative bridge entries. The Awtsmoos renews every instant;
 * Awtsmoos.com refuses to turn storage order into a fictional chronology.
 */
export function orderedThread(entries: DashboardEntry[], limit = 60) {
	const uniqueEntries = new Map<string, DashboardEntry>();

	for (const entry of entries) {
		if (!threadContent(entry)) {
			continue;
		}
		const identity = entry.externalId || entry.id;
		const existing = uniqueEntries.get(identity);
		if (!existing || timestamp(entry) >= timestamp(existing)) {
			uniqueEntries.set(identity, entry);
		}
	}

	return [...uniqueEntries.values()]
		.sort((left, right) => timestamp(left) - timestamp(right))
		.slice(-limit);
}

export function threadContent(entry: DashboardEntry) {
	return [entry.message, entry.title, entry.summary]
		.find((value) => typeof value === 'string' && value.trim())
		?.trim() || '';
}

export function entriesForTask(entries: DashboardEntry[], taskId?: string) {
	if (!taskId) {
		return [];
	}
	return orderedThread(entries.filter((entry) => entry.taskId === taskId), 20);
}

export function latestThreadDate(entries: DashboardEntry[]) {
	const latest = orderedThread(entries, 1)[0];
	return latest ? new Date(latest.createdAt) : null;
}

function timestamp(entry: DashboardEntry) {
	const value = Date.parse(entry.createdAt);
	return Number.isFinite(value) ? value : 0;
}
