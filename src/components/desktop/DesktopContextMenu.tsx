//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import {
	DashboardSquare01Icon,
	Image01Icon,
	Link01Icon,
	ViewIcon
} from '@hugeicons/core-free-icons';
import type { StudioAppRecord } from '../../api/studioAppsClient';
import { systemApps, wallpapers, type DesktopAppId, type WallpaperId } from './desktopCatalog';

export type DesktopContextTarget =
	| { kind: 'desktop' }
	| { kind: 'system'; appId: DesktopAppId }
	| { kind: 'built'; app: StudioAppRecord };

interface DesktopContextMenuProps {
	x: number;
	y: number;
	target: DesktopContextTarget;
	wallpaper: WallpaperId;
	onClose: () => void;
	onWallpaperChange: (id: WallpaperId) => void;
	onOpenSystem: (id: DesktopAppId) => void;
	onHideSystem: (id: DesktopAppId) => void;
	onOpenBuilt: (app: StudioAppRecord) => void;
	onHideBuilt: (app: StudioAppRecord) => void;
}

export default function DesktopContextMenu(props: DesktopContextMenuProps) {
	const target = props.target;
	const left = Math.min(props.x, window.innerWidth - 248);
	const top = Math.min(props.y, window.innerHeight - 330);
	const systemApp = target.kind === 'system' ? systemApps.find((item) => item.id === target.appId) : null;
	const builtApp = target.kind === 'built' ? target.app : null;

	return <><button aria-label="Close desktop menu" onClick={props.onClose} className="fixed inset-0 z-40 cursor-default" /><section className="fixed z-50 w-56 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1 text-neutral-900 shadow-2xl" style={{ left, top }}>
		{target.kind === 'desktop' && <><MenuTitle icon={Image01Icon} label="Wallpaper" /><div className="grid grid-cols-2 gap-1 p-1">{wallpapers.map((item) => <button key={item.id} onClick={() => props.onWallpaperChange(item.id)} className={`rounded-xl border p-1 text-left ${props.wallpaper === item.id ? 'border-neutral-700' : 'border-neutral-200'}`}><span className="block h-12 rounded-lg bg-cover bg-center" style={{ backgroundImage: item.background }} /><span className="mt-1 block truncate px-1 text-[9px] font-medium">{item.name}</span></button>)}</div><div className="my-1 h-px bg-neutral-100" /><MenuButton icon={DashboardSquare01Icon} label="Open Apps" onClick={() => props.onOpenSystem('apps')} /></>}
		{systemApp && <><MenuTitle icon={systemApp.icon} label={systemApp.name} /><MenuButton icon={ViewIcon} label="Open" onClick={() => props.onOpenSystem(systemApp.id)} />{systemApp.id !== 'apps' && <MenuButton icon={DashboardSquare01Icon} label="Remove from desktop" onClick={() => props.onHideSystem(systemApp.id)} />}</>}
		{builtApp && <><MenuTitle icon={Link01Icon} label={builtApp.name} /><MenuButton icon={ViewIcon} label={builtApp.previewUrl ? 'Open app' : 'Open in Apps'} onClick={() => props.onOpenBuilt(builtApp)} /><MenuButton icon={DashboardSquare01Icon} label="Remove from desktop" onClick={() => props.onHideBuilt(builtApp)} /></>}
	</section></>;
}

function MenuTitle({ icon, label }: { icon: Parameters<typeof HugeiconsIcon>[0]['icon']; label: string }) {
	return <div className="flex items-center gap-2 px-3 py-2 text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400"><HugeiconsIcon icon={icon} size={13} strokeWidth={1.6} />{label}</div>;
}

function MenuButton({ icon, label, onClick }: { icon: Parameters<typeof HugeiconsIcon>[0]['icon']; label: string; onClick: () => void }) {
	return <button onClick={onClick} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[11px] font-medium hover:bg-neutral-100"><HugeiconsIcon icon={icon} size={15} strokeWidth={1.6} className="text-neutral-400" />{label}</button>;
}
