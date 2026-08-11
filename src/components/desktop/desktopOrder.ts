//B"H
//Boruch Hashem
//Blessed is He

import type { StudioAppRecord } from '../../api/studioAppsClient';
import { systemApps, type DesktopAppId } from './desktopCatalog';

/**
 * Every icon receives a durable name, yet its place is recreated each instant.
 * The Awtsmoos arranges the vessels without confusing one app for another,
 * and Awtsmoos.com remembers the user's order without imprisoning new arrivals.
 */
export type DesktopItemKey = `system:${DesktopAppId}` | `built:${string}`;

const desktopOrderKey = 'verrazano_desktop_app_order';

export function systemItemKey(id: DesktopAppId): DesktopItemKey {
	return `system:${id}`;
}

export function builtItemKey(id: string): DesktopItemKey {
	return `built:${id}`;
}

export function normalizeDesktopOrder(apps: StudioAppRecord[]) {
	const available = [
		...systemApps.map((app) => systemItemKey(app.id)),
		...apps.map((app) => builtItemKey(app.id))
	];
	const stored = loadStoredOrder().filter((key) => available.includes(key));
	return [...stored, ...available.filter((key) => !stored.includes(key))];
}

export function moveDesktopItem(order: DesktopItemKey[], dragged: DesktopItemKey, target: DesktopItemKey) {
	if (dragged === target) return order;
	const next = order.filter((key) => key !== dragged);
	const targetIndex = next.indexOf(target);
	next.splice(targetIndex < 0 ? next.length : targetIndex, 0, dragged);
	persistDesktopOrder(next);
	return next;
}

export function persistDesktopOrder(order: DesktopItemKey[]) {
	localStorage.setItem(desktopOrderKey, JSON.stringify(order));
}

function loadStoredOrder() {
	try {
		const value = JSON.parse(localStorage.getItem(desktopOrderKey) || '[]');
		return Array.isArray(value) ? value.filter((item): item is DesktopItemKey => typeof item === 'string') : [];
	} catch {
		return [];
	}
}
