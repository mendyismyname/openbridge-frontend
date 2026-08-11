//B"H

import { useEffect, useMemo, useState } from 'react';
import { runWorkflow, type WorkflowResult } from '../../api/workflowClient';
import { loadRoots, type WorkspaceRoot } from '../../api/workspaceClient';

const workflows = [
	{ id: 'build', name: 'Build project', description: 'Create a production build.', command: 'npm', args: ['run', 'build'], changesFiles: false },
	{ id: 'test', name: 'Run tests', description: 'Run the project test script.', command: 'npm', args: ['test'], changesFiles: false },
	{ id: 'lint', name: 'Check code', description: 'Run the project lint script.', command: 'npm', args: ['run', 'lint'], changesFiles: false },
	{ id: 'git-status', name: 'Review changes', description: 'Show the current Git working tree.', command: 'git', args: ['status', '--short'], changesFiles: false },
	{ id: 'install', name: 'Install dependencies', description: 'Install packages from the project manifest.', command: 'npm', args: ['install'], changesFiles: true }
] as const;

export default function WorkflowPanel() {
	const [roots, setRoots] = useState<WorkspaceRoot[]>([]);
	const [rootId, setRootId] = useState('');
	const [workflowId, setWorkflowId] = useState('build');
	const [cwd, setCwd] = useState('.');
	const [running, setRunning] = useState(false);
	const [result, setResult] = useState<WorkflowResult | null>(null);
	const [message, setMessage] = useState('');
	const runnableRoots = useMemo(() => roots.filter((root) => root.permissions.run), [roots]);
	const workflow = workflows.find((item) => item.id === workflowId) || workflows[0];

	useEffect(() => {
		void loadRoots().then((nextRoots) => {
			setRoots(nextRoots);
			const preferred = nextRoots.find((root) => root.isDefault && root.permissions.run) || nextRoots.find((root) => root.permissions.run);
			setRootId(preferred?.id || '');
		}).catch((cause) => setMessage(cause instanceof Error ? cause.message : 'Could not load workflow roots.'));
	}, []);

	const run = async () => {
		if (!rootId || running) return;
		setRunning(true);
		setMessage('');
		setResult(null);
		try {
			setResult(await runWorkflow({ rootId, command: workflow.command, args: [...workflow.args], cwd }));
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'The workflow could not run.');
		} finally {
			setRunning(false);
		}
	};

	return <div className="grid gap-5 xl:grid-cols-[23rem_minmax(0,1fr)]">
		<section className="rounded-3xl bg-white p-5">
			<div><h2 className="m-0 text-sm font-semibold">Run a workflow</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">OpenBridge runs one allowlisted command inside a root with Run permission.</p></div>
			<div className="mt-5 space-y-3">
				<select value={workflowId} onChange={(event) => setWorkflowId(event.target.value)} className="w-full rounded-xl border-0 bg-neutral-100 px-3 py-3 text-xs font-semibold outline-none">{workflows.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
				<p className="m-0 rounded-xl bg-neutral-50 px-3 py-2.5 text-xs leading-5 text-neutral-500">{workflow.description}</p>
				<select value={rootId} onChange={(event) => setRootId(event.target.value)} className="w-full rounded-xl border-0 bg-neutral-100 px-3 py-3 text-xs font-semibold outline-none"><option value="">Choose a runnable root</option>{runnableRoots.map((root) => <option key={root.id} value={root.id}>{root.name}</option>)}</select>
				<input value={cwd} onChange={(event) => setCwd(event.target.value)} placeholder="Working folder, relative to root" className="w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" />
				<div className="rounded-xl bg-neutral-950 p-3 font-mono text-[11px] text-white">{workflow.command} {workflow.args.join(' ')}</div>
				{workflow.changesFiles && <p className="m-0 rounded-xl bg-amber-50 px-3 py-2.5 text-[10px] leading-4 text-amber-800">This workflow can change dependency files and installed packages.</p>}
				<button onClick={() => void run()} disabled={!rootId || running} className="w-full rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">{running ? 'Running…' : 'Run now'}</button>
				{!runnableRoots.length && <p className="m-0 text-xs text-rose-600">Enable Run permission on a workspace root first.</p>}
				{message && <p className="m-0 text-xs text-rose-600">{message}</p>}
			</div>
		</section>

		<section className="flex min-h-[28rem] flex-col overflow-hidden rounded-3xl bg-neutral-950 text-white">
			<header className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><h2 className="m-0 text-sm font-semibold">Command receipt</h2><p className="m-0 mt-1 text-[10px] text-neutral-400">Output appears here when the command finishes.</p></div>{result && <span className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${result.exitCode === 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>Exit {result.exitCode}</span>}</header>
			<pre className="m-0 min-h-0 flex-1 overflow-auto p-5 text-[11px] leading-5 text-neutral-300">{result ? formatResult(result) : running ? 'Running workflow…' : 'No workflow has run yet.'}</pre>
		</section>
	</div>;
}

function formatResult(result: WorkflowResult) {
	return [`$ ${result.command} ${result.args.join(' ')}`, `cwd: ${result.cwd}`, `duration: ${result.durationMs}ms`, '', result.stdout || '', result.stderr ? `\n[stderr]\n${result.stderr}` : ''].join('\n').trim();
}
