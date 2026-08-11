import { Activity, Braces, CheckCircle2, FolderTree, GitBranch, HardDrive, Play, ShieldCheck } from 'lucide-react';
import { createTask } from '../../api/dashboardClient';

const tools = [
	['Agent status', 'Check the local Node and agent runtime.', 'agent-status', Activity],
	['Frontend build', 'Compile the production Vite bundle.', 'frontend-build', Play],
	['Frontend typecheck', 'Run the TypeScript no-emit validation.', 'frontend-lint', CheckCircle2],
	['Git status', 'Inspect uncommitted repository changes.', 'git-status', GitBranch],
	['Recent commits', 'Show the five newest repository commits.', 'git-recent', GitBranch],
	['Workspace tree', 'List files across the top workspace levels.', 'workspace-tree', FolderTree],
	['Disk usage', 'Measure project folder sizes.', 'disk-usage', HardDrive],
	['API smoke test', 'Verify the OpenBridge bootstrap API.', 'api-smoke', ShieldCheck]
] as const;

export default function ToolsPanel({ refresh }: { refresh: () => Promise<unknown> }) {
	const run = async (label: string, action: string) => {
		await createTask(label, action);
		await refresh();
	};

	return <div className="space-y-3">
		<div><h3 className="m-0 text-sm font-bold">Tunnel tools</h3><p className="m-0 mt-1 text-xs text-neutral-500">Safe, approval-gated diagnostics exposed by the local agent.</p></div>
		{tools.map(([label, description, action, Icon]) => <article key={action} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
			<div className="flex items-start gap-3"><div className="rounded-xl bg-neutral-100 p-2.5"><Icon className="h-4 w-4" /></div><div className="min-w-0 flex-1"><b className="text-sm">{label}</b><p className="m-0 mt-1 text-[11px] leading-relaxed text-neutral-500">{description}</p><code className="mt-2 block text-[10px] text-neutral-400">{action}</code></div></div>
			<button onClick={() => void run(label, action)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white"><Braces className="h-3.5 w-3.5" />Create approved task</button>
		</article>)}
	</div>;
}
