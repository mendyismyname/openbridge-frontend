import { Activity, CheckCircle2, Clock3, FileText, XCircle } from 'lucide-react';
import type { DashboardBootstrap } from '../../api/dashboardClient';

export default function OverviewPanel({ data }: { data: DashboardBootstrap }) {
	const completed = data.tasks.filter((task) => task.status === 'completed').length;
	const pending = data.tasks.filter((task) => task.status === 'awaiting_approval').length;
	const failed = data.tasks.filter((task) => task.status === 'failed').length;
	const cards = [
		['Thread events', data.thread.length, Activity],
		['Awaiting approval', pending, Clock3],
		['Completed tasks', completed, CheckCircle2],
		['Failed tasks', failed, XCircle],
		['Reports', data.reports.length, FileText]
	] as const;

	return <div className="space-y-4">
		<div className="grid grid-cols-2 gap-3">
			{cards.map(([label, value, Icon]) => <article key={label} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
				<Icon className="mb-3 h-4 w-4 text-neutral-400" />
				<p className="m-0 text-2xl font-black text-neutral-900">{value}</p>
				<p className="m-0 mt-1 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">{label}</p>
			</article>)}
		</div>
		<section className="rounded-2xl bg-neutral-950 p-4 text-white">
			<p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">Latest checkpoint</p>
			<p className="mb-0 mt-2 text-sm">{data.sync?.lastImportedAt ? new Date(data.sync.lastImportedAt).toLocaleString() : 'No external mirror import yet.'}</p>
			<p className="mb-0 mt-1 text-xs text-neutral-400">Cursor: {data.sync?.cursor || 'not established'}</p>
		</section>
	</div>;
}
