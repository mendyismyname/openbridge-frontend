//B"H
//Boruch Hashem
//Blessed is He

import { ArrowRight01Icon, File01Icon, Folder01Icon, Home01Icon, Search01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { CreateWorkspaceInput, WorkspaceEntry, WorkspaceRoot } from '../../api/workspaceClient';
import FileContextMenu from './FileContextMenu';
import WorkspaceSwitcher from './WorkspaceSwitcher';

interface WorkspaceExplorerProps {
	roots: WorkspaceRoot[];
	activeRootId: string;
	path: string;
	entries: WorkspaceEntry[];
	changedFiles: string[];
	query: string;
	loading: boolean;
	onQueryChange: (value: string) => void;
	onRootChange: (id: string) => void;
	onCreateWorkspace: (input: CreateWorkspaceInput) => Promise<unknown>;
	onUpdateWorkspace: (id: string, changes: Partial<Pick<WorkspaceRoot, 'name' | 'context'>>) => Promise<unknown>;
	onPathChange: (path: string) => void;
	onOpenEntry: (entry: WorkspaceEntry) => void;
	onOpenPath: (path: string) => void;
	onPreviewEntry: (entry: WorkspaceEntry) => void;
	onChanged: () => Promise<void>;
	onMessage: (message: string) => void;
}

type MenuState = { entry: WorkspaceEntry; x: number; y: number } | null;

/**
 * Separates workspace identity, recent changes, folders, and files. The
 * Awtsmoos renews each path; Awtsmoos.com keeps one-click opening reliable.
 */
export default function WorkspaceExplorer(props: WorkspaceExplorerProps) {
	const [menu, setMenu] = useState<MenuState>(null);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const searchRef = useRef<HTMLInputElement>(null);
	const parts = props.path === '.' ? [] : props.path.split('/');
	const visibleEntries = useMemo(() => props.entries.filter((entry) => entry.name.toLowerCase().includes(props.query.toLowerCase())), [props.entries, props.query]);
	const folders = visibleEntries.filter((entry) => entry.type === 'directory');
	const files = visibleEntries.filter((entry) => entry.type !== 'directory');
	const activeRoot = props.roots.find((root) => root.id === props.activeRootId);

	useEffect(() => setSelectedIndex(0), [props.path, props.query, props.entries]);
	useEffect(() => {
		const focusSearch = () => searchRef.current?.focus();
		window.addEventListener('openbridge:focus-files', focusSearch);
		return () => window.removeEventListener('openbridge:focus-files', focusSearch);
	}, []);

	const goBack = () => props.onPathChange(parts.slice(0, -1).join('/') || '.');
	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.target instanceof HTMLInputElement || !visibleEntries.length) return;
		if (event.key === 'ArrowDown') setSelectedIndex((index) => Math.min(index + 1, visibleEntries.length - 1));
		else if (event.key === 'ArrowUp') setSelectedIndex((index) => Math.max(index - 1, 0));
		else if (event.key === 'Enter' || event.key === 'ArrowRight') props.onOpenEntry(visibleEntries[selectedIndex]);
		else if (event.key === 'Backspace' || event.key === 'ArrowLeft') goBack();
		else return;
		event.preventDefault();
	};
	const renderEntry = (entry: WorkspaceEntry) => {
		const index = visibleEntries.findIndex((item) => item.path === entry.path);
		return <button key={entry.path} onClick={() => props.onOpenEntry(entry)} onFocus={() => setSelectedIndex(index)} onContextMenu={(event) => { event.preventDefault(); setSelectedIndex(index); setMenu({ entry, x: event.clientX, y: event.clientY }); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${index === selectedIndex ? 'bg-neutral-100' : 'hover:bg-neutral-50'}`}><HugeiconsIcon icon={entry.type === 'directory' ? Folder01Icon : File01Icon} size={18} strokeWidth={1.7} className={entry.type === 'directory' ? 'text-amber-500' : 'text-neutral-400'} /><span className="min-w-0 flex-1 truncate text-xs font-medium text-neutral-700">{entry.name}</span>{entry.type === 'file' && <span className="text-[9px] text-neutral-400">{formatBytes(entry.size || 0)}</span>}</button>;
	};

	return (
		<aside className="flex h-full min-h-0 flex-col bg-white">
			<div className="p-4 pb-3"><label className="mb-2 block text-[9px] font-semibold uppercase tracking-[.16em] text-neutral-400">Workspace</label><WorkspaceSwitcher roots={props.roots} activeRootId={props.activeRootId} onChange={props.onRootChange} onCreate={props.onCreateWorkspace} onUpdate={props.onUpdateWorkspace} /><div className="mt-3 flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2.5"><HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={1.7} className="text-neutral-400" /><input ref={searchRef} value={props.query} onChange={(event) => props.onQueryChange(event.target.value)} placeholder="Filter this folder" className="min-w-0 flex-1 bg-transparent text-xs outline-none" /></div><div className="mt-3 flex flex-wrap items-center gap-1 text-[10px] text-neutral-500"><button onClick={() => props.onPathChange('.')} className="rounded-lg p-1.5 hover:bg-neutral-100"><HugeiconsIcon icon={Home01Icon} size={15} strokeWidth={1.7} /></button>{parts.map((part, index) => <span key={`${part}-${index}`} className="flex items-center gap-1"><HugeiconsIcon icon={ArrowRight01Icon} size={11} strokeWidth={1.7} /><button onClick={() => props.onPathChange(parts.slice(0, index + 1).join('/'))} className="rounded-lg px-1.5 py-1 hover:bg-neutral-100">{part}</button></span>)}</div></div>
			<div tabIndex={0} onKeyDown={handleKeyDown} className="min-h-0 flex-1 overflow-y-auto px-2 pb-3 outline-none">{props.changedFiles.length > 0 && <ExplorerSection title="Recently changed">{props.changedFiles.slice(0, 6).map((filePath) => <button key={filePath} onClick={() => props.onOpenPath(filePath)} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-[10px] text-indigo-700 hover:bg-indigo-50"><HugeiconsIcon icon={File01Icon} size={15} strokeWidth={1.7} /><span className="truncate">{filePath}</span></button>)}</ExplorerSection>}{props.loading ? <ExplorerEmpty title="Loading workspace…" copy="Reading the selected folder through OpenBridge." /> : visibleEntries.length === 0 ? <ExplorerEmpty title={props.query ? 'No matching files' : 'This folder is empty'} copy={props.query ? 'Try a shorter file name or clear the filter.' : 'Create a file or choose another workspace.'} /> : <><ExplorerSection title={`Folders · ${folders.length}`}>{folders.map(renderEntry)}</ExplorerSection><ExplorerSection title={`Files · ${files.length}`}>{files.map(renderEntry)}</ExplorerSection></>}</div>
			<div className="px-4 py-2 text-[9px] text-neutral-400">One click opens · ↑↓ select · ← back</div>
			{menu && <FileContextMenu entry={menu.entry} rootId={props.activeRootId} writable={Boolean(activeRoot?.permissions.write)} x={menu.x} y={menu.y} onClose={() => setMenu(null)} onChanged={props.onChanged} onOpen={() => props.onOpenEntry(menu.entry)} onPreview={() => props.onPreviewEntry(menu.entry)} onMessage={props.onMessage} />}
		</aside>
	);
}

function ExplorerSection({ title, children }: { title: string; children: ReactNode }) {
	return <section className="mt-3"><p className="m-0 px-3 pb-1 text-[8px] font-semibold uppercase tracking-[.14em] text-neutral-400">{title}</p>{children}</section>;
}

function ExplorerEmpty({ title, copy }: { title: string; copy: string }) {
	return <div className="mx-3 mt-8 rounded-2xl bg-neutral-50 p-5 text-center"><p className="m-0 text-xs font-semibold text-neutral-700">{title}</p><p className="m-0 mt-2 text-[10px] leading-5 text-neutral-400">{copy}</p></div>;
}

function formatBytes(bytes: number) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
	return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
