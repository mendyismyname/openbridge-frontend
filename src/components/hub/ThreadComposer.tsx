import { useMemo, useState } from 'react';
import { appendThread, createTask } from '../../api/dashboardClient';

const commands = [
	{ value: 'message', label: 'Message only', hint: 'Post to the shared thread without creating work' },
	{ value: 'agent-work', label: 'Agent work request', hint: 'Save durable work for this or the next agent session' },
	{ value: 'agent-status', label: 'Check agent status', hint: 'Create an approval-gated diagnostic task' },
	{ value: 'frontend-build', label: 'Build frontend', hint: 'Run the production frontend build' },
	{ value: 'frontend-lint', label: 'Typecheck frontend', hint: 'Run the frontend validation task' },
	{ value: 'git-status', label: 'Inspect Git status', hint: 'Read the current repository state' },
	{ value: 'api-smoke', label: 'Verify OpenBridge API', hint: 'Run the API smoke test' }
] as const;

export default function ThreadComposer({ refresh }: { refresh: () => Promise<unknown> }) {
	const [draft, setDraft] = useState('');
	const [selectedCommand, setSelectedCommand] = useState('agent-work');
	const slashQuery = draft.startsWith('/') ? draft.slice(1).toLowerCase() : null;
	const matches = useMemo(() => slashQuery === null ? [] : commands.filter((command) => `${command.value} ${command.label}`.toLowerCase().includes(slashQuery)), [slashQuery]);

	const choose = (command: typeof commands[number]) => {
		setSelectedCommand(command.value);
		setDraft('');
	};

	const submit = async () => {
		const message = draft.trim();
		if (!message || message.startsWith('/')) return;
		if (selectedCommand === 'message') await appendThread(message);
		else await createTask(message, selectedCommand);
		setDraft('');
		setSelectedCommand('agent-work');
		await refresh();
	};

	const selected = commands.find((command) => command.value === selectedCommand) || commands[1];

	return <div className="relative sticky bottom-0 space-y-2 border-t border-neutral-200 bg-white/95 pt-3 backdrop-blur">
		{slashQuery !== null && <div className="absolute bottom-full left-0 right-0 z-20 mb-2 max-h-64 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">{matches.map((command) => <button key={command.value} onClick={() => choose(command)} className="block w-full rounded-xl px-3 py-2 text-left hover:bg-neutral-50"><span className="block text-xs font-semibold">/{command.value}</span><span className="mt-0.5 block text-[10px] text-neutral-500">{command.hint}</span></button>)}{matches.length === 0 && <p className="m-0 p-3 text-xs text-neutral-500">No matching command.</p>}</div>}
		<div className="rounded-xl border border-neutral-200 bg-white p-2 focus-within:border-neutral-400">
			<textarea className="w-full resize-none border-0 p-1 text-sm outline-none" rows={3} value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void submit(); } }} placeholder="Describe work, or type / for commands…" />
			<div className="flex items-center justify-between border-t border-neutral-100 pt-2"><button onClick={() => setDraft('/')} className="rounded-lg bg-neutral-100 px-2 py-1 text-[10px] font-bold text-neutral-600">/{selected.value}</button><button className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white" onClick={() => void submit()}>{selectedCommand === 'message' ? 'Send' : 'Create task'}</button></div>
		</div>
		<p className="m-0 text-[10px] text-neutral-500">{selected.hint}</p>
	</div>;
}
