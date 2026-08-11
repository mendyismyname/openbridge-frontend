import { useState } from 'react';
import { createTask, taskAction, type DashboardTask } from '../../api/dashboardClient';

const actions = [
	['agent-status', 'Check agent status'],
	['frontend-build', 'Build frontend'],
	['git-status', 'Inspect Git status']
] as const;

export default function TaskPanel({ tasks, refresh }: { tasks: DashboardTask[]; refresh: () => Promise<unknown> }) {
	const [title, setTitle] = useState('Build frontend');
	const [action, setAction] = useState('frontend-build');

	const submit = async () => {
		await createTask(title, action);
		await refresh();
	};

	const act = async (id: string, next: 'approve' | 'cancel') => {
		await taskAction(id, next);
		await refresh();
	};

	return <div className="space-y-3">
		<div className="grid gap-2">
			<input className="rounded-xl border p-3 text-sm" value={title} onChange={(event) => setTitle(event.target.value)} />
			<select className="rounded-xl border p-3 text-sm" value={action} onChange={(event) => setAction(event.target.value)}>
				{actions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
			</select>
			<button className="rounded-xl bg-black px-4 py-3 text-sm text-white" onClick={submit}>Create approval task</button>
		</div>
		{tasks.map((task) => <article key={task.id} className="rounded-xl border p-3">
			<div className="flex items-start justify-between gap-2">
				<div><b className="text-sm">{task.title}</b><p className="m-0 text-xs text-neutral-500">{task.action}</p></div>
				<span className="rounded-full bg-neutral-100 px-2 py-1 text-[10px]">{task.status}</span>
			</div>
			{task.result?.summary && <p className="mt-2 text-xs">{task.result.summary}</p>}
			{task.logs?.length ? <pre className="mt-3 max-h-44 overflow-auto rounded-lg bg-neutral-950 p-3 text-[10px] text-white">{task.logs.join('')}</pre> : null}
			{task.artifacts?.map((artifact) => <details key={artifact.id} className="mt-2 text-xs"><summary>{artifact.name}</summary><pre className="mt-2 overflow-auto rounded-lg bg-neutral-100 p-2">{artifact.content}</pre></details>)}
			{task.status === 'awaiting_approval' && <div className="mt-3 flex gap-2">
				<button className="rounded-lg bg-emerald-600 px-3 py-1 text-xs text-white" onClick={() => act(task.id, 'approve')}>Approve</button>
				<button className="rounded-lg bg-neutral-200 px-3 py-1 text-xs" onClick={() => act(task.id, 'cancel')}>Cancel</button>
			</div>}
		</article>)}
	</div>;
}
