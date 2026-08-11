//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Attachment01Icon, Folder01Icon } from '@hugeicons/core-free-icons';
import { ChevronLeft, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { listWorkspace, type WorkspaceEntry } from '../../../api/workspaceClient';
import type { StudioReference } from '../../../api/studioAppsClient';

interface StudioReferencePickerProps {
	open: boolean;
	rootId: string;
	selected: StudioReference[];
	onClose: () => void;
	onChange: (references: StudioReference[]) => void;
}

export default function StudioReferencePicker(props: StudioReferencePickerProps) {
	const [path, setPath] = useState('.');
	const [entries, setEntries] = useState<WorkspaceEntry[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const load = async (nextPath: string) => {
		setLoading(true);
		setError('');
		try {
			const listing = await listWorkspace(nextPath, props.rootId);
			setEntries(listing.entries);
			setPath(nextPath);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not browse this workspace.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (props.open && props.rootId) void load('.');
	}, [props.open, props.rootId]);

	if (!props.open) return null;

	const add = (entry: WorkspaceEntry) => {
		if (props.selected.some((item) => item.path === entry.path)) return;
		props.onChange([...props.selected, { path: entry.path, name: entry.name, type: entry.type === 'directory' ? 'directory' : 'file' }]);
	};

	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4">
		<section className="flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl">
			<header className="flex items-start justify-between border-b border-neutral-100 px-5 py-4"><div><h2 className="m-0 text-sm font-semibold">Add workspace references</h2><p className="m-0 mt-1 text-xs text-neutral-500">Verra receives these paths as context for the build.</p></div><button aria-label="Close references" onClick={props.onClose} className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100"><X className="h-4 w-4" /></button></header>
			<div className="flex items-center gap-3 border-b border-neutral-100 px-5 py-3"><button disabled={path === '.'} onClick={() => void load(parentPath(path))} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 disabled:opacity-25"><ChevronLeft className="h-4 w-4" /></button><p className="m-0 min-w-0 flex-1 truncate text-[10px] text-neutral-400">/{path === '.' ? '' : path}</p><span className="text-[10px] font-semibold text-neutral-500">{props.selected.length} attached</span></div>
			<div className="min-h-0 flex-1 overflow-y-auto p-2">{loading && <p className="p-5 text-xs text-neutral-400">Loading files…</p>}{!loading && entries.map((entry) => <div key={entry.path} className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-neutral-50"><button onClick={() => entry.type === 'directory' ? void load(entry.path) : add(entry)} className="flex min-w-0 flex-1 items-center gap-3 px-1 py-2 text-left"><HugeiconsIcon icon={entry.type === 'directory' ? Folder01Icon : Attachment01Icon} size={17} strokeWidth={1.6} className={entry.type === 'directory' ? 'text-amber-500' : 'text-neutral-400'} /><span className="truncate text-xs font-medium">{entry.name}</span></button><button onClick={() => add(entry)} disabled={props.selected.some((item) => item.path === entry.path)} className="rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[9px] font-semibold disabled:opacity-30">Attach</button></div>)}{!loading && entries.length === 0 && <p className="p-5 text-xs text-neutral-400">No visible files here.</p>}{error && <p className="p-5 text-xs text-rose-600">{error}</p>}</div>
			<footer className="flex items-center justify-between border-t border-neutral-100 px-5 py-4"><p className="m-0 text-[10px] text-neutral-400">References remain inside this workspace.</p><button onClick={props.onClose} className="rounded-xl bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-white">Done</button></footer>
		</section>
	</div>;
}

function parentPath(value: string) {
	const parts = value.split('/').filter(Boolean);
	parts.pop();
	return parts.join('/') || '.';
}
