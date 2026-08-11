//B"H
//Boruch Hashem
//Blessed is He

import Editor from '@monaco-editor/react';
import { ExternalLink, FileCode2, Image, MonitorPlay, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { rawWorkspaceFileUrl, readWorkspaceFile, type WorkspaceEntry } from '../../api/workspaceClient';
import { workspaceFileKind } from './fileKinds';

interface FilePreviewPaneProps {
	entry: WorkspaceEntry;
	rootId: string;
	sourceUrl?: string;
	onClose: () => void;
}

type HtmlMode = 'preview' | 'code';

/**
 * A light preview room surrounds media while code remains dark and exact. The
 * Awtsmoos renews both views; Awtsmoos.com lets HTML cross between them cleanly.
 */
export default function FilePreviewPane({ entry, rootId, sourceUrl, onClose }: FilePreviewPaneProps) {
	const kind = workspaceFileKind(entry.path);
	const source = sourceUrl || rawWorkspaceFileUrl(entry.path, rootId);
	const [mode, setMode] = useState<HtmlMode>('preview');
	const [content, setContent] = useState('');
	const [error, setError] = useState('');

	useEffect(() => {
		setMode('preview');
		setContent('');
		setError('');
	}, [entry.path]);

	useEffect(() => {
		if (kind !== 'site' || mode !== 'code' || content) {
			return;
		}
		void readWorkspaceFile(entry.path, rootId)
			.then((file) => setContent(file.content))
			.catch((cause) => setError(cause instanceof Error ? cause.message : 'Could not read this HTML file.'));
	}, [content, entry.path, kind, mode, rootId]);

	return (
		<section className="flex h-full min-h-0 flex-col bg-[#f6f7f9] text-neutral-900">
			<header className="flex min-h-14 shrink-0 items-center justify-between gap-3 bg-white px-4">
				<div className="flex min-w-0 items-center gap-3">
					<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">{kind === 'site' ? <MonitorPlay className="h-4 w-4" /> : kind === 'image' ? <Image className="h-4 w-4" /> : <FileCode2 className="h-4 w-4" />}</span>
					<div className="min-w-0"><p className="m-0 truncate text-xs font-semibold">{entry.name}</p><p className="m-0 mt-0.5 truncate text-[9px] text-neutral-400">{entry.path}</p></div>
				</div>
				<div className="flex items-center gap-2">
					{kind === 'site' && <div className="flex rounded-xl bg-neutral-100 p-1"><button onClick={() => setMode('preview')} className={`rounded-lg px-3 py-1.5 text-[9px] font-semibold ${mode === 'preview' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-400'}`}>Preview</button><button onClick={() => setMode('code')} className={`rounded-lg px-3 py-1.5 text-[9px] font-semibold ${mode === 'code' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-400'}`}>Code</button></div>}
					{kind === 'site' && mode === 'preview' && <a href={source} target="_blank" rel="noreferrer" aria-label="Open preview in new tab" className="rounded-xl bg-neutral-100 p-2.5 text-neutral-500 hover:bg-neutral-200"><ExternalLink className="h-4 w-4" /></a>}
					<button onClick={onClose} aria-label="Close preview" className="rounded-xl bg-neutral-100 p-2.5 text-neutral-500 hover:bg-neutral-200"><X className="h-4 w-4" /></button>
				</div>
			</header>

			<div className="min-h-0 flex-1 p-3">
				<div className={`h-full overflow-hidden rounded-2xl ${kind === 'site' && mode === 'code' ? 'bg-[#090b0e]' : 'bg-white'}`}>
					{kind === 'image' && <PreviewCenter><img src={source} alt={entry.name} className="max-h-full max-w-full rounded-xl object-contain shadow-lg" /></PreviewCenter>}
					{kind === 'video' && <PreviewCenter><video src={source} controls className="max-h-full max-w-full rounded-xl" /></PreviewCenter>}
					{kind === 'audio' && <PreviewCenter><audio src={source} controls className="w-full max-w-xl" /></PreviewCenter>}
					{kind === 'site' && mode === 'preview' && <iframe title={entry.name} src={source} className="h-full w-full border-0 bg-white" sandbox="allow-forms allow-modals allow-popups allow-scripts allow-same-origin" />}
					{kind === 'site' && mode === 'code' && !error && <Editor value={content} language="html" theme="vs-dark" options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, lineHeight: 21, padding: { top: 18, bottom: 18 }, automaticLayout: true }} />}
					{error && <PreviewEmpty title="Preview unavailable" copy={error} />}
				</div>
			</div>
		</section>
	);
}

function PreviewCenter({ children }: { children: React.ReactNode }) { return <div className="flex h-full items-center justify-center overflow-auto p-6">{children}</div>; }
function PreviewEmpty({ title, copy }: { title: string; copy: string }) { return <div className="flex h-full items-center justify-center p-8 text-center"><div><p className="m-0 text-sm font-semibold">{title}</p><p className="m-0 mt-2 max-w-sm text-xs leading-5 text-neutral-400">{copy}</p></div></div>; }
