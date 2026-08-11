//B"H
//Boruch Hashem
//Blessed is He

import { HugeiconsIcon } from '@hugeicons/react';
import { useState, type DragEvent, type MouseEvent, type ReactNode } from 'react';
import type { StudioAppRecord } from '../../api/studioAppsClient';
import { systemApps, type DesktopAppId } from './desktopCatalog';
import { builtItemKey, systemItemKey, type DesktopItemKey } from './desktopOrder';

interface DesktopIconGridProps {
	apps: StudioAppRecord[];
	order: DesktopItemKey[];
	hiddenSystemApps: DesktopAppId[];
	welcomeFiles?: ReactNode;
	onMove: (dragged: DesktopItemKey, target: DesktopItemKey) => void;
	onOpenSystem: (app: DesktopAppId) => void;
	onOpenBuiltApp: (app: StudioAppRecord) => void;
	onContextSystem: (event: MouseEvent, app: DesktopAppId) => void;
	onContextBuilt: (event: MouseEvent, app: StudioAppRecord) => void;
}

/**
 * The desktop is a constellation whose order belongs to the user. The Awtsmoos
 * renews every icon; Awtsmoos.com keeps the drag receipt durable without
 * confusing a system vessel for a built app.
 */
export default function DesktopIconGrid(props: DesktopIconGridProps) {
	const [dragged, setDragged] = useState<DesktopItemKey | null>(null);
	const items = props.order.flatMap((key) => resolveItem(key, props));

	const startDrag = (event: DragEvent, key: DesktopItemKey) => {
		setDragged(key);
		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setData('text/plain', key);
	};

	const drop = (event: DragEvent, target: DesktopItemKey) => {
		event.preventDefault();
		const source = dragged || event.dataTransfer.getData('text/plain') as DesktopItemKey;
		if (source) props.onMove(source, target);
		setDragged(null);
	};

	return (
		<div className="grid w-fit grid-cols-2 gap-x-5 gap-y-5 p-6 sm:grid-cols-6 sm:p-8">
			{props.welcomeFiles}
			{items.map((item) => (
				<DesktopButton
					key={item.key}
					label={item.label}
					dragging={dragged === item.key}
					onClick={item.onOpen}
					onContextMenu={item.onContextMenu}
					onDragStart={(event) => startDrag(event, item.key)}
					onDragEnd={() => setDragged(null)}
					onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; }}
					onDrop={(event) => drop(event, item.key)}
				>
					{item.icon}
				</DesktopButton>
			))}
		</div>
	);
}

function resolveItem(key: DesktopItemKey, props: DesktopIconGridProps) {
	if (key.startsWith('system:')) {
		const id = key.slice(7) as DesktopAppId;
		const app = systemApps.find((candidate) => candidate.id === id);
		if (!app || props.hiddenSystemApps.includes(id)) return [];
		return [{
			key: systemItemKey(id),
			label: app.name,
			icon: <HugeiconsIcon icon={app.icon} size={27} strokeWidth={1.55} />,
			onOpen: () => props.onOpenSystem(id),
			onContextMenu: (event: MouseEvent) => props.onContextSystem(event, id)
		}];
	}
	const app = props.apps.find((candidate) => candidate.id === key.slice(6) && candidate.onDesktop);
	if (!app) return [];
	return [{
		key: builtItemKey(app.id),
		label: app.name,
		icon: <span className="text-lg font-semibold">{app.name.slice(0, 1).toUpperCase()}</span>,
		onOpen: () => props.onOpenBuiltApp(app),
		onContextMenu: (event: MouseEvent) => props.onContextBuilt(event, app)
	}];
}

interface DesktopButtonProps {
	label: string;
	dragging: boolean;
	children: ReactNode;
	onClick: () => void;
	onContextMenu: (event: MouseEvent) => void;
	onDragStart: (event: DragEvent) => void;
	onDragEnd: () => void;
	onDragOver: (event: DragEvent) => void;
	onDrop: (event: DragEvent) => void;
}

function DesktopButton(props: DesktopButtonProps) {
	return <button draggable onClick={props.onClick} onContextMenu={props.onContextMenu} onDragStart={props.onDragStart} onDragEnd={props.onDragEnd} onDragOver={props.onDragOver} onDrop={props.onDrop} className={`group flex w-24 cursor-grab flex-col items-center gap-2 rounded-2xl p-2 text-center text-white hover:bg-white/10 active:cursor-grabbing ${props.dragging ? 'opacity-45' : ''}`}><span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-black/30 shadow-xl backdrop-blur-xl transition duration-150 group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:bg-black/40 group-active:scale-95">{props.children}</span><span className="max-w-full truncate text-[11px] font-semibold drop-shadow-[0_1px_3px_rgba(0,0,0,.8)]">{props.label}</span></button>;
}
