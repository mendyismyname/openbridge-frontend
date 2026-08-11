//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Activity01Icon, FolderLibraryIcon, Target01Icon } from '@hugeicons/core-free-icons';
import { useEffect, useMemo, useState } from 'react';
import { createTask, saveSection, type DashboardTask } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import type { Project } from '../types';

type ProjectRecord = Project & { taskId?: string; queueStatus?: string };

export default function ProjectsView() {
	const { data, refresh } = useDashboard();
	const [projects, setProjects] = useState<ProjectRecord[]>([]);
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [creating, setCreating] = useState(false);
	const tasks = data?.tasks || [];
	const liveTasks = useMemo(() => tasks.filter((task) => !['completed', 'failed', 'cancelled'].includes(task.status)), [tasks]);

	useEffect(() => {
		const stored = data?.settings?.projects;
		if (Array.isArray(stored)) setProjects(syncProjects(stored as ProjectRecord[], tasks));
	}, [data, tasks]);
	const persist = async (next: ProjectRecord[]) => {
		await saveSection('settings', { ...(data?.settings || {}), projects: next });
		await refresh();
	};
	const add = async () => {
		if (!name.trim() || creating) return;
		setCreating(true);
		try {
			const response = await createTask(name.trim(), 'agent-work', false);
			const project: ProjectRecord = { id: crypto.randomUUID(), name: name.trim(), description: description.trim(), status: 'active', progress: 0, subtasks: [], taskId: response.task.id, queueStatus: response.task.status };
			await persist([project, ...projects]);
			setName('');
			setDescription('');
		} finally {
			setCreating(false);
		}
	};

	return <main className="h-full overflow-y-auto bg-[#f7f7f8] px-5 py-6 lg:px-8"><div className="mx-auto max-w-6xl">
		<header className="flex flex-wrap items-end justify-between gap-4"><div><p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">Active work</p><h1 className="m-0 mt-1 text-2xl font-semibold">Projects</h1><p className="m-0 mt-2 text-sm text-neutral-500">Outcomes Verra is responsible for delivering.</p></div><span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-neutral-500">{liveTasks.length} active tasks</span></header>
		<section className="mt-7 rounded-3xl bg-white p-5"><div className="grid gap-3 md:grid-cols-[14rem_1fr_auto]"><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Project name" className="rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><input value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What does done look like?" className="rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><button disabled={!name.trim() || creating} onClick={() => void add()} className="rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">{creating ? 'Creating…' : 'Create project'}</button></div></section>
		<section className="mt-6 overflow-hidden rounded-3xl bg-white"><div className="grid grid-cols-[minmax(0,1fr)_8rem_7rem] border-b border-neutral-100 px-5 py-3 text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400"><span>Project</span><span>Status</span><span>Progress</span></div>{projects.map((project) => <article key={project.id} className="grid grid-cols-[minmax(0,1fr)_8rem_7rem] items-center border-b border-neutral-100 px-5 py-4 last:border-0"><div className="flex min-w-0 items-start gap-3"><HugeiconsIcon icon={FolderLibraryIcon} size={18} strokeWidth={1.7} className="mt-0.5 shrink-0 text-neutral-400" /><div className="min-w-0"><p className="m-0 truncate text-sm font-semibold">{project.name}</p><p className="m-0 mt-1 truncate text-xs text-neutral-500">{project.description || 'No outcome defined yet.'}</p></div></div><Status status={project.queueStatus || 'queued'} /><div><div className="h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-neutral-950" style={{ width: `${Math.max(6, project.progress || 0)}%` }} /></div><p className="m-0 mt-1 text-[9px] text-neutral-400">{project.progress || 0}%</p></div></article>)}{projects.length === 0 && <div className="py-14 text-center"><HugeiconsIcon icon={Target01Icon} size={28} strokeWidth={1.5} className="mx-auto text-neutral-300" /><p className="m-0 mt-3 text-xs text-neutral-400">No projects yet.</p></div>}</section>
		<section className="mt-6 rounded-3xl bg-neutral-950 p-5 text-white"><div className="flex items-center gap-3"><HugeiconsIcon icon={Activity01Icon} size={19} strokeWidth={1.7} className="text-neutral-400" /><div><h2 className="m-0 text-sm font-semibold">Verra’s queue</h2><p className="m-0 mt-1 text-xs text-neutral-400">Work currently moving across projects.</p></div></div><div className="mt-4 grid gap-2 md:grid-cols-2">{liveTasks.slice(0, 6).map((task) => <div key={task.id} className="rounded-xl bg-white/5 px-3 py-3"><p className="m-0 truncate text-xs font-semibold">{task.title}</p><p className="m-0 mt-1 text-[10px] capitalize text-neutral-400">{task.status.replaceAll('_', ' ')}</p></div>)}</div></section>
	</div></main>;
}

function syncProjects(projects: ProjectRecord[], tasks: DashboardTask[]) {
	return projects.map((project) => {
		const task = tasks.find((item) => item.id === project.taskId);
		if (!task) return project;
		return { ...project, queueStatus: task.status, progress: task.status === 'completed' ? 100 : project.progress };
	});
}
function Status({ status }: { status: string }) {
	const style = status === 'completed' ? 'bg-emerald-50 text-emerald-700' : status === 'running' ? 'bg-blue-50 text-blue-700' : 'bg-neutral-100 text-neutral-500';
	return <span className={`w-fit rounded-full px-2.5 py-1 text-[9px] font-semibold capitalize ${style}`}>{status.replaceAll('_', ' ')}</span>;
}
