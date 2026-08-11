import { useMemo, useState } from 'react';
import type { DashboardEntry } from '../../api/dashboardClient';

export default function ReportsPanel({ reports }: { reports: DashboardEntry[] }) {
	const [query, setQuery] = useState('');
	const visible = useMemo(() => [...reports].sort((left, right) => {
		return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
	}).filter((entry) => {
		const content = `${entry.title || ''} ${entry.summary || ''} ${entry.message || ''}`.toLowerCase();
		return content.includes(query.toLowerCase());
	}), [query, reports]);

	return <div className="space-y-3">
		<input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-neutral-200 p-3 text-sm" placeholder="Search reports…" />
		{visible.length === 0 && <p className="text-sm text-neutral-500">No matching reports.</p>}
		{visible.map((entry) => <article key={entry.id} className="rounded-2xl border border-neutral-200 p-4">
			<div className="flex items-center justify-between gap-3"><b className="text-sm">{entry.title || entry.type || 'Report'}</b><small className="text-[10px] text-neutral-400">{new Date(entry.createdAt).toLocaleString()}</small></div>
			<p className="mb-0 mt-2 whitespace-pre-wrap text-xs text-neutral-600">{entry.summary || entry.message}</p>
		</article>)}
	</div>;
}
