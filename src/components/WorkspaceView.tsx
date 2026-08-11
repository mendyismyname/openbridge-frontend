//B"H
//Boruch Hashem
//Blessed is He

import { FolderOpen, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPreview } from '../api/previewClient';
import type { WorkspaceEntry } from '../api/workspaceClient';
import { useDashboard } from '../hooks/useDashboard';
import { useWorkspaceFiles } from '../hooks/useWorkspaceFiles';
import { latestTask, taskChangedFiles } from './activity/taskProgress';
import CodeEditorPane from './workspace/CodeEditorPane';
import EditorTabs from './workspace/EditorTabs';
import FilePreviewPane from './workspace/FilePreviewPane';
import WorkspaceEmptyState from './workspace/WorkspaceEmptyState';
import WorkspaceExplorer from './workspace/WorkspaceExplorer';
import { workspaceFileKind } from './workspace/fileKinds';

/**
 * Files stays light while code enters the dark editor. The Awtsmoos renews
 * every path; Awtsmoos.com keeps workspaces named, contextual, and editable.
 */
export default function WorkspaceView() {
	const dashboard = useDashboard();
	const files = useWorkspaceFiles();
	const [explorerOpen, setExplorerOpen] = useState(true);
	const [previewEntry, setPreviewEntry] = useState<WorkspaceEntry | null>(null);
	const [previewSource, setPreviewSource] = useState('');
	const [message, setMessage] = useState('');
	const recentFiles = taskChangedFiles(latestTask(dashboard.data?.tasks || []));

	const preview = async (entry: WorkspaceEntry) => {
		if (!files.activeRoot) return;
		setMessage('');
		setPreviewSource('');
		try {
			if (workspaceFileKind(entry.path) === 'site') {
				const parentPath = entry.path.split('/').slice(0, -1).join('/') || '.';
				const created = await createPreview({ type: 'folder', rootId: files.activeRoot.id, path: parentPath, title: entry.name, ttlMinutes: 60 });
				const url = new URL(created.sharePath, window.location.origin);
				url.pathname = `${url.pathname}/${encodeURIComponent(entry.name)}`;
				setPreviewSource(url.toString());
			}
			setPreviewEntry(entry);
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'Could not open this preview.');
		}
	};
	const openEntry = async (entry: WorkspaceEntry) => {
		if (entry.type === 'directory') {
			setPreviewEntry(null);
			await files.openEntry(entry);
		} else if (workspaceFileKind(entry.path) === 'code') {
			setPreviewEntry(null);
			await files.openEntry(entry);
		} else {
			await preview(entry);
		}
		if (window.innerWidth < 768) setExplorerOpen(false);
	};
	const openPath = async (rawPath: string) => {
		const path = normalizePath(rawPath, files.activeRoot?.name);
		await openEntry({ path, name: path.split('/').pop() || path, type: 'file' });
	};

	useEffect(() => {
		const openRequestedFile = (event: Event) => {
			const path = (event as CustomEvent<{ path?: string }>).detail?.path;
			if (path) void openPath(path);
		};
		window.addEventListener('openbridge:open-file', openRequestedFile);
		return () => window.removeEventListener('openbridge:open-file', openRequestedFile);
	}, [files.activeRoot?.id, files.documents]);

	return (
		<main className="relative h-full min-w-0 overflow-hidden bg-[#eef0f3] p-3 text-neutral-900">
			<div className="flex h-full min-w-0 flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_80px_rgba(15,23,42,.10)]">
				<header className="flex h-14 shrink-0 items-center justify-between bg-white px-4"><div className="flex min-w-0 items-center gap-3"><button onClick={() => setExplorerOpen((value) => !value)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500 hover:bg-neutral-200">{explorerOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}</button><div className="min-w-0"><p className="m-0 text-xs font-semibold">Files</p><p className="m-0 mt-0.5 truncate text-[9px] text-neutral-400">{previewEntry?.path || files.activeDocument?.path || files.workspace?.root || 'Choose a workspace'}</p></div></div><span className="flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1.5 text-[9px] text-neutral-500"><FolderOpen className="h-3.5 w-3.5" />{files.activeRoot?.name || 'No workspace'}</span></header>
				<div className="relative flex min-h-0 flex-1 overflow-hidden bg-[#f6f7f9]">
					{explorerOpen && <div className="absolute inset-y-0 left-0 z-30 w-[19rem] bg-white shadow-xl md:static md:z-auto md:w-[18rem] md:shrink-0 md:shadow-none"><WorkspaceExplorer roots={files.roots} activeRootId={files.activeRoot?.id || ''} path={files.path} entries={files.entries} changedFiles={recentFiles} query={files.query} loading={files.loading} onQueryChange={files.setQuery} onRootChange={(id) => void files.changeRoot(id)} onCreateWorkspace={files.createWorkspace} onUpdateWorkspace={files.updateWorkspace} onPathChange={(path) => void files.refresh(path)} onOpenEntry={(entry) => void openEntry(entry)} onOpenPath={(path) => void openPath(path)} onPreviewEntry={(entry) => void preview(entry)} onChanged={() => files.refresh(files.path)} onMessage={setMessage} /></div>}
					{explorerOpen && <button aria-label="Close files sidebar" onClick={() => setExplorerOpen(false)} className="absolute inset-0 z-20 bg-black/20 md:hidden" />}
					<section className="flex min-h-0 min-w-0 flex-1 flex-col">{previewEntry && files.activeRoot ? <FilePreviewPane entry={previewEntry} rootId={files.activeRoot.id} sourceUrl={previewSource} onClose={() => { setPreviewEntry(null); setPreviewSource(''); }} /> : <><EditorTabs documents={files.documents} activePath={files.activePath} onSelect={files.setActivePath} onClose={files.closeDocument} />{files.activeDocument ? <CodeEditorPane document={files.activeDocument} writable={Boolean(files.activeRoot?.permissions.write)} saving={files.saving} onChange={files.updateDocument} onSave={() => void files.saveDocument()} /> : files.error && !files.workspace ? <WorkspaceEmptyState kind="unavailable" message={files.error} onRetry={() => void files.reload()} /> : <WorkspaceEmptyState kind="empty" root={files.workspace?.root} />}</>}</section>
				</div>
				{(files.error || message) && <div className="absolute bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-xl bg-neutral-900 px-4 py-3 text-xs text-white shadow-xl">{files.error || message}</div>}
			</div>
		</main>
	);
}

function normalizePath(path: string, rootName?: string) {
	const clean = path.replace(/^\.\//, '').replace(/^\/Users\/[^/]+\/Documents\//, '');
	return rootName && clean.startsWith(`${rootName}/`) ? clean.slice(rootName.length + 1) : clean;
}
