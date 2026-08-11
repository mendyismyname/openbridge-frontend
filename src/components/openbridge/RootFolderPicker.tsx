//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Folder01Icon } from '@hugeicons/core-free-icons';
import { useEffect, useState } from 'react';
import { browseRootFolders, type RootFolderBrowser } from '../../api/workspaceClient';

interface RootFolderPickerProps {
	open: boolean;
	initialPath?: string;
	onClose: () => void;
	onSelect: (path: string) => void;
}

export default function RootFolderPicker({ open, initialPath, onClose, onSelect }: RootFolderPickerProps) {
	const [browser, setBrowser] = useState<RootFolderBrowser | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const browse = async (folderPath?: string) => {
		setLoading(true);
		setError('');
		try {
			setBrowser(await browseRootFolders(folderPath));
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not browse local folders.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (open) void browse(initialPath);
	}, [open, initialPath]);

	if (!open) return null;

	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
		<section className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
			<header className="flex items-start justify-between border-b border-neutral-100 px-5 py-4">
				<div><h2 className="m-0 text-sm font-semibold">Choose a local folder</h2><p className="m-0 mt-1 text-xs text-neutral-500">OpenBridge will request permissions after you choose.</p></div>
				<button onClick={onClose} className="rounded-lg px-2 py-1 text-sm text-neutral-400 hover:bg-neutral-100">×</button>
			</header>

			<div className="border-b border-neutral-100 px-5 py-3">
				<div className="flex flex-wrap gap-2">{browser?.locations.map((location) => <button key={location.id} onClick={() => void browse(location.path)} className="rounded-lg bg-neutral-100 px-3 py-1.5 text-[10px] font-semibold">{location.name}</button>)}</div>
				<div className="mt-3 flex items-center gap-2"><button disabled={!browser?.parentPath} onClick={() => void browse(browser?.parentPath || undefined)} className="rounded-lg bg-neutral-100 px-3 py-2 text-[10px] font-semibold disabled:opacity-30">Back</button><p className="m-0 min-w-0 flex-1 truncate text-[10px] text-neutral-400">{browser?.currentPath || 'Loading…'}</p></div>
			</div>

			<div className="min-h-0 flex-1 overflow-y-auto p-2">
				{loading && <p className="p-5 text-xs text-neutral-400">Loading folders…</p>}
				{!loading && browser?.folders.map((folder) => <button key={folder.path} onClick={() => void browse(folder.path)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-neutral-100"><HugeiconsIcon icon={Folder01Icon} size={18} strokeWidth={1.7} className="text-amber-500" /><span className="truncate text-xs font-medium">{folder.name}</span></button>)}
				{!loading && browser && browser.folders.length === 0 && <p className="p-5 text-xs text-neutral-400">This folder has no visible subfolders.</p>}
				{error && <p className="p-5 text-xs text-rose-600">{error}</p>}
			</div>

			<footer className="flex items-center justify-between border-t border-neutral-100 px-5 py-4"><span className="max-w-[70%] truncate text-[10px] text-neutral-400">{browser?.currentPath}</span><button disabled={!browser} onClick={() => browser && onSelect(browser.currentPath)} className="rounded-xl bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-30">Choose this folder</button></footer>
		</section>
	</div>;
}
