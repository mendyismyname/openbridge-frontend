//B"H

import { useEffect, useMemo, useState } from 'react';
import { createPreview, loadPreviews, type PreviewRecord, type PreviewType } from '../../api/previewClient';
import { loadRoots, type WorkspaceRoot } from '../../api/workspaceClient';
import PreviewList from './PreviewList';
import PreviewPathBrowser from './PreviewPathBrowser';

export default function PreviewPanel() {
	const [roots, setRoots] = useState<WorkspaceRoot[]>([]);
	const [previews, setPreviews] = useState<PreviewRecord[]>([]);
	const [type, setType] = useState<PreviewType>('folder');
	const [rootId, setRootId] = useState('');
	const [selectedPath, setSelectedPath] = useState('.');
	const [localUrl, setLocalUrl] = useState('http://localhost:5173');
	const [title, setTitle] = useState('');
	const [ttlMinutes, setTtlMinutes] = useState(60);
	const [message, setMessage] = useState('');
	const [creating, setCreating] = useState(false);
	const readableRoots = useMemo(() => roots.filter((root) => root.permissions.read), [roots]);

	const refresh = async () => {
		const [nextRoots, nextPreviews] = await Promise.all([loadRoots(), loadPreviews()]);
		setRoots(nextRoots);
		setPreviews(nextPreviews);
		setRootId((current) => current || nextRoots.find((root) => root.isDefault)?.id || nextRoots[0]?.id || '');
	};

	useEffect(() => { void refresh().catch((cause) => setMessage(cause instanceof Error ? cause.message : 'Could not load previews.')); }, []);

	const create = async () => {
		if (creating) return;
		setCreating(true);
		setMessage('');
		try {
			const preview = await createPreview({
				type,
				title: title.trim() || undefined,
				rootId: type === 'app' ? undefined : rootId,
				path: type === 'app' ? undefined : selectedPath,
				url: type === 'app' ? localUrl : undefined,
				ttlMinutes
			});
			const url = new URL(preview.sharePath, window.location.origin).toString();
			await navigator.clipboard.writeText(url).catch(() => undefined);
			setMessage('Preview created. The link was copied.');
			setTitle('');
			await refresh();
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'Could not create this preview.');
		} finally {
			setCreating(false);
		}
	};

	return <div className="grid gap-5 xl:grid-cols-[24rem_minmax(0,1fr)]">
		<section className="rounded-3xl bg-white p-5">
			<div><h2 className="m-0 text-sm font-semibold">Create a preview</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">Share a scoped file, folder, or local web app with an expiring link.</p></div>
			<div className="mt-5 grid grid-cols-3 rounded-xl bg-neutral-100 p-1">{(['file', 'folder', 'app'] as const).map((item) => <button key={item} onClick={() => { setType(item); setSelectedPath(item === 'folder' ? '.' : ''); }} className={`rounded-lg px-3 py-2 text-[10px] font-semibold capitalize ${type === item ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500'}`}>{item}</button>)}</div>
			<div className="mt-4 space-y-3">
				<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Preview title (optional)" className="w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" />
				{type === 'app' ? <input value={localUrl} onChange={(event) => setLocalUrl(event.target.value)} placeholder="http://localhost:5173" className="w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /> : <><select value={rootId} onChange={(event) => { setRootId(event.target.value); setSelectedPath(type === 'folder' ? '.' : ''); }} className="w-full rounded-xl border-0 bg-neutral-100 px-3 py-3 text-xs font-semibold outline-none">{readableRoots.map((root) => <option key={root.id} value={root.id}>{root.name}</option>)}</select>{rootId && <PreviewPathBrowser rootId={rootId} type={type} selectedPath={selectedPath} onSelect={setSelectedPath} />}</>}
				<select value={ttlMinutes} onChange={(event) => setTtlMinutes(Number(event.target.value))} className="w-full rounded-xl border-0 bg-neutral-100 px-3 py-3 text-xs outline-none"><option value={15}>Expires in 15 minutes</option><option value={60}>Expires in 1 hour</option><option value={1440}>Expires in 1 day</option><option value={10080}>Expires in 7 days</option></select>
				<button onClick={() => void create()} disabled={creating || (type !== 'app' && !selectedPath)} className="w-full rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">{creating ? 'Creating…' : 'Create and copy link'}</button>
				{message && <p className="m-0 text-xs text-neutral-500">{message}</p>}
			</div>
		</section>
		<PreviewList previews={previews} onRefresh={refresh} onMessage={setMessage} />
	</div>;
}
