import { useEffect, useMemo, useRef } from 'react';
import { taskAction, type DashboardEntry, type DashboardTask } from '../../api/dashboardClient';

interface ThreadTimelineProps {
	entries: DashboardEntry[];
	tasks: DashboardTask[];
	refresh: () => Promise<unknown>;
}

export default function ThreadTimeline({ entries, tasks, refresh }: ThreadTimelineProps) {
	const bottomRef = useRef<HTMLDivElement | null>(null);
	const sortedEntries = useMemo(() => [...entries].sort((left, right) => {
		return new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
	}), [entries]);
	const taskById = useMemo(() => new Map(tasks.map((task) => [task.id, task])), [tasks]);

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
	}, [sortedEntries.length, tasks]);

	const act = async (id: string, action: 'approve' | 'cancel') => {
		await taskAction(id, action);
		await refresh();
	};

	return <div className="space-y-3">
		{sortedEntries.length === 0 && <p className="text-sm text-neutral-500">Start the OpenBridge thread.</p>}
		{sortedEntries.map((entry) => {
			const task = entry.taskId ? taskById.get(entry.taskId) : undefined;
			return <article key={entry.id} className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm">
				<div className="flex items-center justify-between gap-3">
					<b className="text-[11px] uppercase tracking-wide text-neutral-700">{entry.source || 'OpenBridge'}</b>
					<small className="text-[10px] text-neutral-400">{new Date(entry.createdAt).toLocaleString()}</small>
				</div>
				<p className="mb-0 mt-2 whitespace-pre-wrap text-sm text-neutral-800">{entry.message || entry.summary}</p>
				{task && <div className="mt-3 rounded-xl bg-neutral-50 p-3">
					<div className="flex items-start justify-between gap-2">
						<div><b className="text-sm">{task.title}</b><p className="m-0 text-xs text-neutral-500">{task.action}</p></div>
						<span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold">{task.status}</span>
					</div>
					{task.result?.summary && <p className="mt-2 text-xs">{task.result.summary}</p>}
					{task.logs?.length ? <details className="mt-2"><summary className="cursor-pointer text-xs font-semibold">View logs</summary><pre className="mt-2 max-h-48 overflow-auto rounded-lg bg-neutral-950 p-3 text-[10px] text-white">{task.logs.join('')}</pre></details> : null}
					{task.status === 'awaiting_approval' && <div className="mt-3 flex gap-2">
						<button className="rounded-lg bg-emerald-600 px-3 py-1 text-xs text-white" onClick={() => act(task.id, 'approve')}>Approve</button>
						<button className="rounded-lg bg-neutral-200 px-3 py-1 text-xs" onClick={() => act(task.id, 'cancel')}>Cancel</button>
					</div>}
				</div>}
			</article>;
		})}
		<div ref={bottomRef} />
	</div>;
}
