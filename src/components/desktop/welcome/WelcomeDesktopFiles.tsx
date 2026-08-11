//B"H
//Boruch Hashem
//Blessed is He

import { HugeiconsIcon } from '@hugeicons/react';
import { ComputerIcon, FolderLibraryIcon, Link01Icon, Target01Icon } from '@hugeicons/core-free-icons';
import { useState, type DragEvent, type MouseEvent } from 'react';
import { welcomeFiles, type WelcomeFileId } from './welcomeFiles';

interface WelcomeDesktopFilesProps {
	order: WelcomeFileId[];
	hidden: WelcomeFileId[];
	onOpen: (id: WelcomeFileId) => void;
	onMove: (dragged: WelcomeFileId, target: WelcomeFileId) => void;
	onHide: (id: WelcomeFileId) => void;
}

const iconById = {
	'start-here': Link01Icon,
	'demo-workspace': FolderLibraryIcon,
	'private-bridge': ComputerIcon,
	'build-with-verra': Target01Icon
};

/**
 * These welcome files are real doors, not decorative icons. The Awtsmoos gives
 * each click an opening and each drag a remembered place; Awtsmoos.com keeps
 * removal reversible through Apps.
 */
export default function WelcomeDesktopFiles(props: WelcomeDesktopFilesProps) {
	const [dragged, setDragged] = useState<WelcomeFileId | null>(null);
	const [menu, setMenu] = useState<{ id: WelcomeFileId; x: number; y: number } | null>(null);
	const visible = props.order
		.map((id) => welcomeFiles.find((file) => file.id === id))
		.filter((file) => file && !props.hidden.includes(file.id));

	const startDrag = (event: DragEvent, id: WelcomeFileId) => {
		setDragged(id);
		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setData('text/plain', id);
	};

	const drop = (event: DragEvent, target: WelcomeFileId) => {
		event.preventDefault();
		const source = dragged || event.dataTransfer.getData('text/plain') as WelcomeFileId;
		if (source && source !== target) props.onMove(source, target);
		setDragged(null);
	};

	const openMenu = (event: MouseEvent, id: WelcomeFileId) => {
		event.preventDefault();
		event.stopPropagation();
		setMenu({ id, x: event.clientX, y: event.clientY });
	};

	return (
		<>
			{visible.map((file) => file && (
				<button
					key={file.id}
					draggable
					onClick={() => props.onOpen(file.id)}
					onDragStart={(event) => startDrag(event, file.id)}
					onDragEnd={() => setDragged(null)}
					onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; }}
					onDrop={(event) => drop(event, file.id)}
					onContextMenu={(event) => openMenu(event, file.id)}
					className={`group flex w-24 cursor-grab flex-col items-center gap-2 rounded-2xl p-2 text-center text-white hover:bg-white/10 active:cursor-grabbing ${dragged === file.id ? 'opacity-45' : ''}`}
				>
					<span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-xl backdrop-blur-xl transition duration-150 group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-active:scale-95">
						<HugeiconsIcon icon={iconById[file.id]} size={26} strokeWidth={1.55} />
					</span>
					<span className="max-w-full text-[11px] font-semibold leading-4 drop-shadow-[0_1px_3px_rgba(0,0,0,.8)]">{file.name}</span>
				</button>
			))}
			{menu && <WelcomeMenu menu={menu} onClose={() => setMenu(null)} onOpen={props.onOpen} onHide={props.onHide} />}
		</>
	);
}

function WelcomeMenu(props: { menu: { id: WelcomeFileId; x: number; y: number }; onClose: () => void; onOpen: (id: WelcomeFileId) => void; onHide: (id: WelcomeFileId) => void }) {
	return <><button aria-label="Close file menu" onClick={props.onClose} className="fixed inset-0 z-40 cursor-default" /><div className="fixed z-50 w-44 rounded-xl border border-neutral-200 bg-white p-1 text-neutral-900 shadow-xl" style={{ left: props.menu.x, top: props.menu.y }}><button onClick={() => { props.onOpen(props.menu.id); props.onClose(); }} className="w-full rounded-lg px-3 py-2 text-left text-[11px] font-medium hover:bg-neutral-100">Open</button><button onClick={() => { props.onHide(props.menu.id); props.onClose(); }} className="w-full rounded-lg px-3 py-2 text-left text-[11px] font-medium text-rose-600 hover:bg-rose-50">Remove from desktop</button></div></>;
}
