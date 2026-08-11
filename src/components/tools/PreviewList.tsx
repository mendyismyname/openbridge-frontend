//B"H

import type { PreviewRecord } from '../../api/previewClient';
import { revokePreview } from '../../api/previewClient';

interface PreviewListProps {
	previews: PreviewRecord[];
	onRefresh: () => Promise<void>;
	onMessage: (message: string) => void;
}

export default function PreviewList({ previews, onRefresh, onMessage }: PreviewListProps) {
	const active = previews.filter((preview) => preview.status === 'active');

	const copy = async (preview: PreviewRecord) => {
		await navigator.clipboard.writeText(new URL(preview.sharePath, window.location.origin).toString());
		onMessage('Preview link copied.');
	};

	const revoke = async (preview: PreviewRecord) => {
		await revokePreview(preview.id);
		onMessage(`Revoked ${preview.title}.`);
		await onRefresh();
	};

	return <section className="rounded-3xl bg-white p-5">
		<div><h2 className="m-0 text-sm font-semibold">Active previews</h2><p className="m-0 mt-1 text-xs text-neutral-500">Links expire automatically and can be revoked immediately.</p></div>
		<div className="mt-4 divide-y divide-neutral-100">{active.map((preview) => {
			const url = new URL(preview.sharePath, window.location.origin).toString();
			return <article key={preview.id} className="py-4">
				<div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><div className="flex items-center gap-2"><p className="m-0 truncate text-xs font-semibold">{preview.title}</p><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">{preview.type}</span></div><p className="m-0 mt-1 truncate text-[10px] text-neutral-400">Expires {new Date(preview.expiresAt).toLocaleString()}</p></div><div className="flex gap-2"><a href={url} target="_blank" rel="noreferrer" className="rounded-lg bg-neutral-950 px-3 py-1.5 text-[10px] font-semibold text-white">Open</a><button onClick={() => void copy(preview)} className="rounded-lg bg-neutral-100 px-3 py-1.5 text-[10px] font-semibold">Copy</button><button onClick={() => void revoke(preview)} className="px-2 text-[10px] font-semibold text-rose-600">Revoke</button></div></div>
			</article>;
		})}{active.length === 0 && <p className="py-8 text-center text-xs text-neutral-400">No active previews.</p>}</div>
	</section>;
}
