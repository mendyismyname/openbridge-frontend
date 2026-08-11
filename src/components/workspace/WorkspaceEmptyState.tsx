//B"H
//Boruch Hashem
//Blessed is He

import { Code2, FolderOpen, RefreshCw } from 'lucide-react';

interface WorkspaceEmptyStateProps {
	kind: 'empty' | 'unavailable';
	message?: string;
	root?: string;
	onRetry?: () => void;
}

/**
 * Empty space becomes an invitation rather than a void. The Awtsmoos creates
 * the next path anew; Awtsmoos.com makes the next useful action visible.
 */
export default function WorkspaceEmptyState({ kind, message, root, onRetry }: WorkspaceEmptyStateProps) {
	const unavailable = kind === 'unavailable';

	return (
		<div className="flex h-full items-center justify-center bg-[#f6f7f9] p-8 text-center">
			<div className="max-w-sm rounded-[1.75rem] bg-white p-8 shadow-[0_18px_60px_rgba(15,23,42,.07)]">
				<span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-500">
					{unavailable ? <FolderOpen className="h-5 w-5" /> : <Code2 className="h-5 w-5" />}
				</span>
				<h2 className="m-0 mt-5 text-sm font-semibold text-neutral-800">{unavailable ? 'Connect a workspace' : 'Choose a file to begin'}</h2>
				<p className="m-0 mt-2 text-xs leading-5 text-neutral-400">{message || 'Folders open with one click. Code opens in the editor, while images, media, and HTML open in a clean preview.'}</p>
				{root && <p className="m-0 mt-4 rounded-xl bg-neutral-100 px-3 py-2 text-[10px] text-neutral-500">{root}</p>}
				{onRetry && <button onClick={onRetry} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-white"><RefreshCw className="h-3.5 w-3.5" />Retry</button>}
			</div>
		</div>
	);
}
