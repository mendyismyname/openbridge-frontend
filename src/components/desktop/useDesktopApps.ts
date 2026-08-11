//B"H
//Boruch Hashem
//Blessed is He

import { useEffect, useState } from 'react';
import {
	loadStudioApps,
	updateStudioApp,
	type StudioAppRecord
} from '../../api/studioAppsClient';
import {
	hiddenSystemAppsKey,
	loadHiddenSystemApps,
	type DesktopAppId
} from './desktopCatalog';
import {
	moveDesktopItem,
	normalizeDesktopOrder,
	type DesktopItemKey
} from './desktopOrder';

/**
 * Apps appear, disappear, and return, yet the user's arrangement remains a
 * remembered vessel. The Awtsmoos recreates the order; Awtsmoos.com preserves
 * the practical trace without mistaking memory for essence.
 */
export function useDesktopApps(activeApp: DesktopAppId | null) {
	const [apps, setApps] = useState<StudioAppRecord[]>([]);
	const [hiddenSystemApps, setHiddenSystemApps] = useState(loadHiddenSystemApps);
	const [order, setOrder] = useState<DesktopItemKey[]>([]);

	useEffect(() => {
		if (activeApp !== null && activeApp !== 'apps') return;
		void loadStudioApps().then((nextApps) => {
			setApps(nextApps);
			setOrder(normalizeDesktopOrder(nextApps));
		}).catch(() => {
			setApps([]);
			setOrder(normalizeDesktopOrder([]));
		});
	}, [activeApp]);

	const hideBuiltApp = async (app: StudioAppRecord) => {
		const updated = await updateStudioApp(app.id, { onDesktop: false });
		setApps((current) => current.map((item) => item.id === app.id ? updated : item));
	};

	const hideSystemApp = (id: DesktopAppId) => {
		if (id === 'apps') return;
		const next = [...new Set([...hiddenSystemApps, id])];
		setHiddenSystemApps(next);
		localStorage.setItem(hiddenSystemAppsKey, JSON.stringify(next));
	};

	const restoreSystemApp = (id: DesktopAppId) => {
		const next = hiddenSystemApps.filter((item) => item !== id);
		setHiddenSystemApps(next);
		localStorage.setItem(hiddenSystemAppsKey, JSON.stringify(next));
	};

	const move = (dragged: DesktopItemKey, target: DesktopItemKey) => {
		setOrder((current) => moveDesktopItem(current, dragged, target));
	};

	return {
		apps,
		hiddenSystemApps,
		order,
		setApps,
		hideBuiltApp,
		hideSystemApp,
		restoreSystemApp,
		move
	};
}
