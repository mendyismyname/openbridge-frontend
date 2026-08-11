import { useState } from 'react';
import { Activity, ChevronDown, ChevronUp, Play, RefreshCw, Server } from 'lucide-react';
import { runAgentCommand } from '../api/agentClient';
import { useAgentBridge } from '../hooks/useAgentBridge';

export default function AgentBridgePanel() {
	const { state, refresh } = useAgentBridge();
	const [expanded, setExpanded] = useState(false);
	const [command, setCommand] = useState('git');
	const [argumentsText, setArgumentsText] = useState('status --short --branch');
	const [output, setOutput] = useState('Ready.');

	const execute = async () => {
		setOutput('Running…');
		try {
			const { result } = await runAgentCommand(command, argumentsText.split(/\s+/).filter(Boolean));
			setOutput([result.stdout, result.stderr].filter(Boolean).join('\n') || `Exit ${result.exitCode ?? 0}`);
		} catch (error) {
			setOutput(error instanceof Error ? error.message : 'Command failed');
		}
	};

	return (
		<aside className="fixed bottom-4 left-4 z-[100] w-[min(420px,calc(100vw-2rem))] rounded-2xl border border-neutral-200 bg-white/95 shadow-2xl backdrop-blur-xl">
			<button className="flex w-full items-center justify-between p-3 text-left" onClick={() => setExpanded(!expanded)}>
				<div className="flex items-center gap-2">
					<span className={`h-2 w-2 rounded-full ${state.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
					<Server className="h-4 w-4" />
					<div>
						<p className="m-0 text-xs font-bold">OpenBridge Agent</p>
						<p className="m-0 max-w-[260px] truncate text-[10px] text-neutral-500">{state.config?.workspaceRoot || state.error || 'Connecting…'}</p>
					</div>
				</div>
				{expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
			</button>
			{expanded && (
				<div className="space-y-3 border-t border-neutral-100 p-3">
					<div className="grid grid-cols-3 gap-2 text-center text-[10px]">
						<div className="rounded-lg bg-neutral-50 p-2"><b>{state.files.length}</b><br />Files</div>
						<div className="rounded-lg bg-neutral-50 p-2"><b>{state.snapshot?.processes?.length || 0}</b><br />Processes</div>
						<div className="rounded-lg bg-neutral-50 p-2"><b>{state.snapshot?.tasks?.length || 0}</b><br />Tasks</div>
					</div>
					<div className="grid grid-cols-[.45fr_1fr_auto] gap-2">
						<input className="rounded-lg border p-2 text-xs" value={command} onChange={(event) => setCommand(event.target.value)} />
						<input className="rounded-lg border p-2 text-xs" value={argumentsText} onChange={(event) => setArgumentsText(event.target.value)} />
						<button className="rounded-lg bg-black p-2 text-white" onClick={execute}><Play className="h-4 w-4" /></button>
					</div>
					<pre className="max-h-32 overflow-auto rounded-lg bg-neutral-950 p-3 text-[10px] text-neutral-200">{output}</pre>
					<div className="flex items-center justify-between text-[10px] text-neutral-500">
						<span className="flex items-center gap-1"><Activity className="h-3 w-3" />{state.activity[0]?.message || state.activity[0]?.status || 'Live event stream ready'}</span>
						<button onClick={() => void refresh()}><RefreshCw className="h-3.5 w-3.5" /></button>
					</div>
				</div>
			)}
		</aside>
	);
}
