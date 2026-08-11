//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Activity01Icon } from '@hugeicons/core-free-icons';
import { useMemo } from 'react';
import { useDashboard } from '../hooks/useDashboard';

export default function MissionControlView() {
	const { data, connected } = useDashboard();
	const tasks = data?.tasks || [];
	const thread = data?.thread || [];
	const current = tasks.find((task) => task.status === 'running') || tasks.find((task) => ['queued', 'awaiting_agent', 'awaiting_approval'].includes(task.status));
	const recent = useMemo(() => [...thread].reverse().slice(0, 14), [thread]);

	return <main className="h-full overflow-y-auto bg-[#f7f7f8] px-5 py-6 lg:px-8">
		<div className="mx-auto max-w-5xl">
			<header className="flex flex-wrap items-end justify-between gap-4"><div><p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">Activity</p><h1 className="m-0 mt-1 text-2xl font-semibold">What Verra is doing</h1></div><span className={`rounded-full px-3 py-1.5 text-[10px] font-semibold ${connected ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{connected ? 'Live' : 'Reconnecting'}</span></header>

		<section className="mt-7 rounded-3xl bg-neutral-950 p-6 text-white">
			<div className="flex items-start gap-4"><HugeiconsIcon icon={Activity01Icon} size={22} strokeWidth={1.7} className="mt-0.5 shrink-0 text-neutral-400" /><div><p className="m-0 text-[10px] font-semibold uppercase tracking-[.16em] text-neutral-400">{current ? current.status.replaceAll('_', ' ') : 'Ready'}</p><h2 className="m-0 mt-2 text-xl font-semibold">{current?.title || 'The queue is clear.'}</h2><p className="m-0 mt-3 max-w-2xl text-sm leading-6 text-neutral-400">{current ? 'Guide Verra from the right rail while work continues.' : 'Start from the workspace when you are ready.'}</p></div></div>
		</section>

		<section className="mt-8"><div className="flex items-center justify-between"><h2 className="m-0 text-sm font-semibold">Recent</h2><span className="text-[10px] text-neutral-400">Latest first</span></div><div className="mt-3 divide-y divide-neutral-200 rounded-2xl bg-white px-4">{recent.map((item) => <article key={item.id} className="flex gap-3 py-4"><span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.type === 'task_completed' ? 'bg-emerald-500' : 'bg-neutral-300'}`} /><div className="min-w-0 flex-1"><p className="m-0 break-words text-sm text-neutral-700">{item.message || item.title || item.summary || 'Update'}</p><p className="m-0 mt-1 text-[10px] text-neutral-400">{new Date(item.createdAt).toLocaleString()}</p></div></article>)}{recent.length === 0 && <p className="m-0 py-6 text-sm text-neutral-400">No updates yet.</p>}</div></section>
		</div>
	</main>;
}
