//B"H
// Boruch Hashem
// Blessed is He
// The dashboard gathers scattered work into clear vessels, so each task may be seen without distortion.

import { Activity, AlertCircle, CheckCircle2, Clock3, Server } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useDashboard } from '../hooks/useDashboard';
import type { ComputerAction, ConnectedAccount, Project } from '../types';

interface DashboardViewProps {
	actions: ComputerAction[];
	projects: Project[];
	accounts: ConnectedAccount[];
	onApprove: (actionId: string) => void;
	onDecline: (actionId: string) => void;
	onAuth: (actionId: string) => void;
	activeDeepLinkId: string | null;
	setCurrentTab: (tab: string) => void;
	onToggleAccount: (id: string) => void;
}

const OPEN_STATUSES = ['awaiting_agent', 'awaiting_approval', 'queued', 'running'];

export default function DashboardView({ setCurrentTab }: DashboardViewProps) {
	const { data, connected, checkingTasks, taskCheck } = useDashboard();
	const [filter, setFilter] = useState<'open' | 'completed' | 'failed' | 'all'>('open');
	const tasks = data?.tasks || [];
	const devices = data?.devices || [];
	const counts = useMemo(() => ({
		open: tasks.filter((task) => OPEN_STATUSES.includes(task.status)).length,
		completed: tasks.filter((task) => task.status === 'completed').length,
		failed: tasks.filter((task) => task.status === 'failed').length
	}), [tasks]);
	const visible = tasks.filter((task) => {
		if (filter === 'all') return true;
		if (filter === 'open') return OPEN_STATUSES.includes(task.status);
		return task.status === filter;
	});
	const activeTask = tasks.find((task) => task.status === 'running');

	return (
		<main className="h-full flex-1 overflow-y-auto bg-[#f7f7f8] p-5 lg:p-8">
			<div className="mx-auto max-w-7xl space-y-6">
				<header className="flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<p className="m-0 text-[10px] font-bold uppercase tracking-[.22em] text-neutral-400">Live OpenBridge state</p>
						<h1 className="m-0 mt-1 text-2xl font-semibold">Operations dashboard</h1>
						<p className="m-0 mt-1 text-sm text-neutral-500">Track active work, respond to requests, and keep sending feedback while the agent works.</p>
					</div>
					<span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${connected ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
						{checkingTasks ? 'Checking tasks' : connected ? 'Agent live' : 'Polling'}
					</span>
				</header>

				{activeTask && (
					<section className="rounded-3xl border border-indigo-200 bg-indigo-50 p-5">
						<p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-indigo-500">GPT is actively working</p>
						<h2 className="m-0 mt-2 break-words text-base font-semibold text-indigo-950">{activeTask.title}</h2>
						<p className="m-0 mt-2 text-sm leading-relaxed text-indigo-700">You can continue sending messages and feedback. New input will be triaged into this active work thread before it closes.</p>
					</section>
				)}

				<section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
					<Metric label="Open" value={counts.open} icon={AlertCircle} />
					<Metric label="Completed" value={counts.completed} icon={CheckCircle2} />
					<Metric label="Failed" value={counts.failed} icon={Clock3} />
					<Metric label="Devices" value={devices.length} icon={Server} />
				</section>

				{taskCheck && (
					<p className="rounded-2xl border border-neutral-200 bg-white p-3 text-xs text-neutral-500">
						Checked {taskCheck.checked} tasks · {taskCheck.awaitingAgent} awaiting agent · {taskCheck.awaitingApproval} awaiting approval
					</p>
				)}

				<section className="rounded-3xl border border-neutral-200 bg-white p-5">
					<div className="flex flex-wrap gap-2">
						{(['open', 'completed', 'failed', 'all'] as const).map((value) => (
							<button key={value} onClick={() => setFilter(value)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${filter === value ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600'}`}>
								{value}
							</button>
						))}
					</div>
					<div className="mt-5 grid gap-4 lg:grid-cols-2">
						{visible.map((task) => (
							<button key={task.id} onClick={() => setCurrentTab('projects')} className="group min-w-0 rounded-3xl border border-neutral-200 bg-neutral-50 p-5 text-left transition hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-white hover:shadow-sm">
								<div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
									<b className="min-w-0 flex-1 break-words text-sm leading-snug text-neutral-900">{task.title}</b>
									<Status status={task.status} />
								</div>
								{task.description && <p className="mb-0 mt-3 break-words text-xs leading-relaxed text-neutral-500">{task.description}</p>}
								{task.result?.summary && <p className="mb-0 mt-3 break-words border-t border-neutral-200 pt-3 text-xs leading-relaxed text-neutral-500">{task.result.summary}</p>}
							</button>
						))}
					</div>
					{visible.length === 0 && <p className="mt-5 rounded-2xl bg-neutral-50 p-6 text-center text-xs text-neutral-500">No tasks match this filter.</p>}
				</section>
			</div>
		</main>
	);
}

function Metric({ label, value, icon: Icon }: { label: string; value: number; icon: typeof Activity }) {
	return (
		<article className="rounded-2xl border border-neutral-200 bg-white p-4">
			<Icon className="h-4 w-4 text-neutral-400" />
			<p className="m-0 mt-4 text-2xl font-bold">{value}</p>
			<p className="m-0 mt-1 text-[10px] font-bold uppercase tracking-wide text-neutral-500">{label}</p>
		</article>
	);
}

function Status({ status }: { status: string }) {
	const style = status === 'completed'
		? 'bg-emerald-100 text-emerald-700'
		: status === 'failed'
			? 'bg-rose-100 text-rose-700'
			: status === 'running'
				? 'bg-indigo-100 text-indigo-700'
				: 'bg-amber-100 text-amber-700';

	return (
		<span className={`inline-flex w-fit max-w-full shrink-0 whitespace-normal break-words rounded-full px-3 py-1 text-left text-[9px] font-bold uppercase leading-snug sm:max-w-[10rem] sm:text-center ${style}`}>
			{status.replaceAll('_', ' ')}
		</span>
	);
}
