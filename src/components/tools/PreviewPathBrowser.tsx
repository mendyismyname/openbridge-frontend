//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { File01Icon, Folder01Icon } from '@hugeicons/core-free-icons';
import { useEffect, useState } from 'react';
import { listWorkspace, type WorkspaceEntry } from '../../api/workspaceClient';
import type { PreviewType } from '../../api/previewClient';

interface PreviewPathBrowserProps {
	rootId: string;
	type: Exclude<PreviewType, 'app'>;
	selectedPath: string;
	onSelect: (path: string) => void;
}

export default function PreviewPathBrowser({ rootId, type, selectedPath, onSelect }: PreviewPathBrowserProps) {
	const [path, setPath] = useState('.');
	const [entries, setEntries] = useState<WorkspaceEntry[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const browse = async (nextPath: string) => {
		setLoading(true);
		setError('');
		try {
			const listing = await listWorkspace(nextPath, rootId);
			setEntries(listing.entries);
			setPath(nextPath);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not browse this root.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => { if (rootId) void browse('.'); }, [rootId]);
	const parent = path === '.' ? null : path.split('/').slice(0, -1).join('/') || '.';

	const open = (entry: WorkspaceEntry) => {
		if (entry.type === 'directory') {
			void browse(entry.path);
			if (type === 'folder') onSelect(entry.path);
			return;
		}
		if (type === 'file') onSelect(entry.path);
	};

	return <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
		<header className="flex items-center justify-between border-b border-neutral-100 px-3 py-2.5"><div className="min-w-0"><p className="m-0 text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400">Choose {type}</p><p className="m-0 mt-1 truncate text-[10px] text-neutral-500">{selectedPath || 'Nothing selected'}</p></div><div className="flex gap-2">{parent && <button onClick={() => void browse(parent)} className="rounded-lg bg-neutral-100 px-2.5 py-1.5 text-[10px] font-semibold">Back</button>}{type === 'folder' && <button onClick={() => onSelect(path)} className="rounded-lg bg-neutral-950 px-2.5 py-1.5 text-[10px] font-semibold text-white">Choose current</button>}</div></header>
		<div className="max-h-64 overflow-y-auto p-2">{loading ? <p className="p-3 text-xs text-neutral-400">Loading…</p> : entries.map((entry) => <button key={entry.path} onClick={() => open(entry)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${selectedPath === entry.path ? 'bg-neutral-950 text-white' : 'hover:bg-neutral-100'}`}><HugeiconsIcon icon={entry.type === 'directory' ? Folder01Icon : File01Icon} size={17} strokeWidth={1.7} className={selectedPath === entry.path ? 'text-neutral-400' : entry.type === 'directory' ? 'text-amber-500' : 'text-neutral-400'} /><span className="truncate text-xs font-medium">{entry.name}</span></button>)}{!loading && entries.length === 0 && <p className="p-3 text-xs text-neutral-400">This folder is empty.</p>}{error && <p className="p-3 text-xs text-rose-600">{error}</p>}</div>
	</div>;
}
