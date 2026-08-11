//B"H
//Boruch Hashem
//Blessed is He

import { ChevronLeft, File, Folder, FolderOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { browseRootFolders, type RootFolderBrowser, type RootFolderEntry } from '../../api/workspaceClient';

interface WorkspacePathPickerProps {
	rootPath: string;
	selectedPaths: string[];
	onChange: (paths: string[]) => void;
}

/**
 * Chooses explicit files and folders as workspace context. The Awtsmoos renews
 * every path; Awtsmoos.com records priority without pretending it is a sandbox.
 */
export default function WorkspacePathPicker({ rootPath, selectedPaths, onChange }: WorkspacePathPickerProps) {
	const [browser, setBrowser] = useState<RootFolderBrowser | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const browse = async (path = rootPath) => {
		setLoading(true);
		setError('');
		try {
			setBrowser(await browseRootFolders(path));
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not browse this folder.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (rootPath) void browse(rootPath);
	}, [rootPath]);

	const relativePath = (absolutePath: string) => absolutePath === rootPath ? '.' : absolutePath.slice(rootPath.length + 1);
	const toggle = (entry: RootFolderEntry) => {
		const relative = relativePath(entry.path);
		onChange(selectedPaths.includes(relative) ? selectedPaths.filter((path) => path !== relative) : [...selectedPaths, relative]);
	};
	const canGoBack = Boolean(browser?.parentPath?.startsWith(rootPath));

	return (
		<section className="overflow-hidden rounded-2xl bg-neutral-100">
			<header className="flex items-center gap-2 px-3 py-2.5">
				<button disabled={!canGoBack} onClick={() => canGoBack && void browse(browser?.parentPath || rootPath)} className="rounded-lg p-2 text-neutral-500 hover:bg-white disabled:opacity-20"><ChevronLeft className="h-4 w-4" /></button>
				<div className="min-w-0 flex-1"><p className="m-0 text-[8px] font-semibold uppercase tracking-[.12em] text-neutral-400">Select context</p><p className="m-0 mt-1 truncate text-[9px] text-neutral-500">{browser ? relativePath(browser.currentPath) : '.'}</p></div>
				<span className="rounded-full bg-white px-2 py-1 text-[8px] text-neutral-500">{selectedPaths.length} selected</span>
			</header>
			<div className="max-h-56 overflow-y-auto bg-white p-2">
				{loading && <p className="p-4 text-[10px] text-neutral-400">Reading files…</p>}
				{error && <p className="p-4 text-[10px] text-rose-600">{error}</p>}
				{!loading && browser?.entries.map((entry) => <PathRow key={entry.path} entry={entry} selected={selectedPaths.includes(relativePath(entry.path))} onToggle={() => toggle(entry)} onOpen={() => entry.type === 'directory' && void browse(entry.path)} />)}
				{!loading && browser?.entries.length === 0 && <p className="p-4 text-[10px] text-neutral-400">No visible files in this folder.</p>}
			</div>
		</section>
	);
}

function PathRow({ entry, selected, onToggle, onOpen }: { entry: RootFolderEntry; selected: boolean; onToggle: () => void; onOpen: () => void }) {
	const Icon = entry.type === 'directory' ? Folder : File;
	return <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-neutral-50"><button onClick={onToggle} className={`h-4 w-4 rounded border ${selected ? 'border-neutral-900 bg-neutral-900' : 'border-neutral-300 bg-white'}`} aria-label={`Select ${entry.name}`}>{selected && <span className="block text-[10px] leading-[14px] text-white">✓</span>}</button><Icon className={`h-4 w-4 ${entry.type === 'directory' ? 'text-amber-500' : 'text-neutral-400'}`} /><span className="min-w-0 flex-1 truncate text-[10px] text-neutral-600">{entry.name}</span>{entry.type === 'directory' && <button onClick={onOpen} className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"><FolderOpen className="h-3.5 w-3.5" /></button>}</div>;
}
