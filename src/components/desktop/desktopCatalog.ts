//B"H

import {
	CodeIcon,
	ComputerIcon,
	DashboardSquare01Icon,
	FolderLibraryIcon,
	Link01Icon,
	Target01Icon
} from '@hugeicons/core-free-icons';
import historicWallpaper from '../../../assets/wallpaper-verrazano-historic.webp';
import nightWallpaper from '../../../assets/wallpaper-verrazano-night.jpg';

export type DesktopAppId = 'studio' | 'apps' | 'files' | 'browser' | 'shell' | 'computer';
export type WallpaperId = 'historic' | 'night-photo' | 'slate' | 'dawn' | 'night';

export const hiddenSystemAppsKey = 'verrazano_hidden_system_apps';

export const systemApps = [
	{ id: 'studio' as const, name: 'Studio', icon: Target01Icon },
	{ id: 'apps' as const, name: 'Apps', icon: DashboardSquare01Icon },
	{ id: 'files' as const, name: 'Files', icon: FolderLibraryIcon },
	{ id: 'browser' as const, name: 'Browser', icon: Link01Icon },
	{ id: 'shell' as const, name: 'Shell', icon: CodeIcon },
	{ id: 'computer' as const, name: 'Computer', icon: ComputerIcon }
];

export const wallpapers = [
	{ id: 'historic' as const, name: 'Harbor', background: `linear-gradient(rgba(5,9,13,.08),rgba(5,9,13,.35)),url(${historicWallpaper})` },
	{ id: 'night-photo' as const, name: 'Night crossing', background: `linear-gradient(rgba(5,9,13,.08),rgba(5,9,13,.35)),url(${nightWallpaper})` },
	{ id: 'slate' as const, name: 'Slate', background: 'radial-gradient(circle at 18% 12%,#6d7b8a 0,#34404b 34%,#161b20 100%)' },
	{ id: 'dawn' as const, name: 'Dawn', background: 'linear-gradient(145deg,#d6b6a8 0%,#8795aa 46%,#2d3848 100%)' },
	{ id: 'night' as const, name: 'Deep night', background: 'radial-gradient(circle at 70% 18%,#35415d 0,#171d2b 42%,#090b10 100%)' }
];

export function loadWallpaperId(): WallpaperId {
	const stored = localStorage.getItem('verrazano_wallpaper');
	return wallpapers.some((item) => item.id === stored) ? stored as WallpaperId : 'historic';
}

export function loadHiddenSystemApps(): DesktopAppId[] {
	try {
		const stored = JSON.parse(localStorage.getItem(hiddenSystemAppsKey) || '[]');
		return Array.isArray(stored) ? stored.filter((id) => systemApps.some((app) => app.id === id) && id !== 'apps') : [];
	} catch {
		return [];
	}
}
