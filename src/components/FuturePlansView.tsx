//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Activity01Icon, Target01Icon } from '@hugeicons/core-free-icons';
import { useEffect, useMemo, useState } from 'react';
import { createTask, saveSection, type DashboardTask } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import type { FuturePlan } from '../types';

type PlanRecord = FuturePlan & {
	workflowStatus?: 'pending' | 'tasks_created' | 'completed' | 'failed';
	taskCount?: number;
	completedAt?: string;
	taskIds?: string[];
};

interface FuturePlansViewProps {
	plans: FuturePlan[];
	onAddPlan: (title: string, description: string, quarter: string, priority: 'high' | 'medium' | 'low') => void;
	onRemovePlan: (id: string) => void;
}

export default function FuturePlansView(_props: FuturePlansViewProps) {
	const { data, refresh } = useDashboard();
	const [plans, setPlans] = useState<PlanRecord[]>([]);
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [target, setTarget] = useState('Q3 2026');
	const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
	const tasks = data?.tasks || [];
	const synced = useMemo(() => plans.map((plan) => syncPlan(plan, tasks)), [plans, tasks]);

	useEffect(() => {
		const stored = data?.settings?.futurePlans;
		if (Array.isArray(stored)) setPlans(stored as PlanRecord[]);
	}, [data]);
	const persist = async (next: PlanRecord[]) => {
		await saveSection('settings', { ...(data?.settings || {}), futurePlans: next });
		await refresh();
	};
	const decompose = async (plan: PlanRecord) => {
		const created: string[] = [];
		for (const taskTitle of buildTaskTitles(plan)) {
			const response = await createTask(`${plan.title}: ${taskTitle}`, 'agent-work', false);
			created.push(response.task.id);
		}
		const next = plans.map((item) => item.id === plan.id ? { ...item, workflowStatus: 'tasks_created' as const, taskCount: created.length, taskIds: created } : item);
		setPlans(next);
		await persist(next);
	};
	const add = async () => {
		if (!title.trim()) return;
		const plan: PlanRecord = { id: crypto.randomUUID(), title: title.trim(), description: description.trim(), quarter: target, priority, estimatedHours: 0, workflowStatus: 'pending' };
		const next = [plan, ...plans];
		setPlans(next);
		setTitle('');
		setDescription('');
		await persist(next);
	};
	const remove = async (id: string) => {
		const next = plans.filter((plan) => plan.id !== id);
		setPlans(next);
		await persist(next);
	};

	return <main className="h-full overflow-y-auto bg-[#f7f7f8] px-5 py-6 lg:px-8"><div className="mx-auto max-w-6xl">
		<header className="flex flex-wrap items-end justify-between gap-4"><div><p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">Roadmap</p><h1 className="m-0 mt-1 text-2xl font-semibold">Plans</h1><p className="m-0 mt-2 text-sm text-neutral-500">Intentions that can become durable work when the timing is right.</p></div><span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-neutral-500">{synced.length} planned</span></header>
		<section className="mt-7 rounded-3xl bg-white p-5"><div className="grid gap-3 md:grid-cols-[1fr_10rem_9rem_auto]"><input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What should happen next?" className="rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><input value={target} onChange={(event) => setTarget(event.target.value)} placeholder="Target" className="rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><select value={priority} onChange={(event) => setPriority(event.target.value as typeof priority)} className="rounded-xl border-0 bg-neutral-100 px-3 py-3 text-xs outline-none"><option value="high">High priority</option><option value="medium">Medium priority</option><option value="low">Low priority</option></select><button onClick={() => void add()} disabled={!title.trim()} className="rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">Add plan</button></div><textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Outcome, constraints, or milestones" className="mt-3 h-20 w-full resize-none rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /></section>
		<section className="mt-6 overflow-hidden rounded-3xl bg-white">{synced.map((plan, index) => <article key={plan.id} className="grid gap-4 border-b border-neutral-100 px-5 py-5 last:border-0 md:grid-cols-[2.5rem_minmax(0,1fr)_9rem_8rem_auto]"><div className="flex h-8 w-8 items-center justify-center rounded-xl bg-neutral-100 text-[10px] font-semibold text-neutral-500">{String(index + 1).padStart(2, '0')}</div><div><div className="flex flex-wrap items-center gap-2"><h2 className="m-0 text-sm font-semibold">{plan.title}</h2><Priority value={plan.priority} /></div><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">{plan.description || 'No detail added yet.'}</p></div><div><p className="m-0 text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Target</p><p className="m-0 mt-1 text-xs font-medium">{plan.quarter}</p></div><Status plan={plan} /><div className="flex items-center justify-end gap-2">{plan.workflowStatus === 'pending' && <button onClick={() => void decompose(plan)} className="rounded-lg bg-neutral-100 px-3 py-2 text-[10px] font-semibold">Create tasks</button>}<button onClick={() => void remove(plan.id)} className="px-2 text-[10px] font-semibold text-rose-600">Remove</button></div></article>)}{synced.length === 0 && <div className="py-14 text-center"><HugeiconsIcon icon={Target01Icon} size={28} strokeWidth={1.5} className="mx-auto text-neutral-300" /><p className="m-0 mt-3 text-xs text-neutral-400">No plans yet.</p></div>}</section>
		<section className="mt-6 flex items-start gap-3 rounded-3xl bg-neutral-950 p-5 text-white"><HugeiconsIcon icon={Activity01Icon} size={19} strokeWidth={1.7} className="mt-0.5 text-neutral-400" /><div><h2 className="m-0 text-sm font-semibold">Plans become work deliberately</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-400">Create tasks only when a plan is ready for Verra. Each milestone becomes implementation, validation, and acceptance work.</p></div></section>
	</div></main>;
}

function buildTaskTitles(plan: PlanRecord) {
	const milestones = plan.description.split(/\n|\.|;/).map((part) => part.trim()).filter(Boolean);
	return (milestones.length ? milestones : [plan.title]).flatMap((goal) => [`Implement — ${goal}`, `Validate — ${goal}`, `Acceptance test — ${goal}`]).slice(0, 12);
}
function syncPlan(plan: PlanRecord, tasks: DashboardTask[]) {
	const linked = (plan.taskIds || []).map((id) => tasks.find((task) => task.id === id)).filter(Boolean) as DashboardTask[];
	if (!linked.length) return plan;
	if (linked.every((task) => task.status === 'completed')) return { ...plan, workflowStatus: 'completed' as const };
	if (linked.some((task) => task.status === 'failed')) return { ...plan, workflowStatus: 'failed' as const };
	return { ...plan, workflowStatus: 'tasks_created' as const, taskCount: linked.length };
}
function Priority({ value }: { value: string }) {
	return <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[9px] font-semibold capitalize text-neutral-500">{value}</span>;
}
function Status({ plan }: { plan: PlanRecord }) {
	const label = plan.workflowStatus === 'completed' ? 'Complete' : plan.workflowStatus === 'failed' ? 'Attention' : plan.workflowStatus === 'tasks_created' ? `${plan.taskCount || 0} tasks` : 'Planned';
	return <span className="h-fit w-fit rounded-full bg-neutral-100 px-2.5 py-1 text-[9px] font-semibold text-neutral-500">{label}</span>;
}
