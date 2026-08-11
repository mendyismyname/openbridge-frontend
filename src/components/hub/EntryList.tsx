import type { DashboardEntry } from '../../api/dashboardClient';

export default function EntryList({ entries, empty }: { entries: DashboardEntry[]; empty: string }) {
	return <div className="space-y-2">
		{entries.length === 0 && <p className="text-sm text-neutral-500">{empty}</p>}
		{entries.map((entry) => <article key={entry.id} className="rounded-xl bg-neutral-50 p-3">
			<b className="text-xs">{entry.title || entry.status || 'Update'}</b>
			<p className="mb-1 mt-1 text-sm">{entry.message || entry.summary}</p>
			<small className="text-neutral-400">{new Date(entry.createdAt).toLocaleString()}</small>
		</article>)}
	</div>;
}
