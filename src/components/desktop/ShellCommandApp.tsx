//B"H

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { runWorkflow } from '../../api/workflowClient';
import { loadRoots, type WorkspaceRoot } from '../../api/workspaceClient';

interface TerminalEntry {
	id: string;
	prompt: string;
	command: string;
	output: string;
	exitCode: number;
}

export default function ShellCommandApp() {
	const [roots, setRoots] = useState<WorkspaceRoot[]>([]);
	const [allowlist, setAllowlist] = useState<string[]>([]);
	const [rootId, setRootId] = useState('');
	const [cwd, setCwd] = useState('.');
	const [line, setLine] = useState('');
	const [entries, setEntries] = useState<TerminalEntry[]>([]);
	const [history, setHistory] = useState<string[]>([]);
	const [historyIndex, setHistoryIndex] = useState(-1);
	const [running, setRunning] = useState(false);
	const endRef = useRef<HTMLDivElement>(null);
	const runnableRoots = useMemo(() => roots.filter((root) => root.permissions.run), [roots]);
	const activeRoot = runnableRoots.find((root) => root.id === rootId);

	useEffect(() => {
		void Promise.all([loadRoots(), fetch('/api/config').then((response) => response.json())]).then(([nextRoots, payload]) => {
			setRoots(nextRoots);
			setAllowlist(payload.config?.commandAllowlist || []);
			const preferred = nextRoots.find((root) => root.isDefault && root.permissions.run) || nextRoots.find((root) => root.permissions.run);
			setRootId(preferred?.id || '');
		}).catch(() => append('system', 'Could not load shell permissions.', 1));
	}, []);

	useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [entries, running]);

	const append = (command: string, output: string, exitCode: number) => {
		setEntries((current) => [...current, { id: crypto.randomUUID(), prompt: `${activeRoot?.name || 'workspace'}:/${cwd === '.' ? '' : cwd}`, command, output, exitCode }]);
	};

	const execute = async () => {
		const commandLine = line.trim();
		if (!commandLine || running) return;
		setLine('');
		setHistory((current) => [...current, commandLine]);
		setHistoryIndex(-1);
		const [command, ...args] = parseArgs(commandLine);
		if (command === 'clear') return setEntries([]);
		if (command === 'pwd') return append(commandLine, `/${cwd === '.' ? '' : cwd}`, 0);
		if (command === 'help') return append(commandLine, `Built-ins: cd, pwd, clear, help\nAllowed: ${allowlist.join(', ')}`, 0);
		if (command === 'cd') {
			setCwd(normalizeCwd(cwd, args[0] || '.'));
			return append(commandLine, '', 0);
		}
		if (!allowlist.includes(command)) return append(commandLine, `${command}: command is not allowed`, 126);
		if (!rootId) return append(commandLine, 'Choose a workspace with Run access.', 1);
		setRunning(true);
		try {
			const result = await runWorkflow({ rootId, command, args, cwd, timeoutMs: 120000 });
			append(commandLine, [result.stdout, result.stderr].filter(Boolean).join('\n').trim(), result.exitCode);
		} catch (cause) {
			append(commandLine, cause instanceof Error ? cause.message : 'Command failed.', 1);
		} finally {
			setRunning(false);
		}
	};

	const handleKey = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			void execute();
		} else if (event.key === 'ArrowUp') {
			event.preventDefault();
			const next = Math.min(historyIndex + 1, history.length - 1);
			setHistoryIndex(next);
			if (next >= 0) setLine(history[history.length - 1 - next]);
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			const next = historyIndex - 1;
			setHistoryIndex(next);
			setLine(next >= 0 ? history[history.length - 1 - next] : '');
		}
	};

	return <section className="flex h-full min-h-0 flex-col bg-[#0b0d10] font-mono text-white">
		<header className="flex h-12 shrink-0 items-center gap-3 border-b border-white/10 px-4"><span className="text-[11px] font-semibold text-neutral-300">Shell</span><select value={rootId} onChange={(event) => { setRootId(event.target.value); setCwd('.'); }} className="rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-[10px] text-neutral-300 outline-none"><option value="">Choose workspace</option>{runnableRoots.map((root) => <option key={root.id} value={root.id}>{root.name}</option>)}</select><span className="min-w-0 flex-1 truncate text-[10px] text-neutral-500">{activeRoot?.path || 'Run access required'}/{cwd === '.' ? '' : cwd}</span><span className="text-[9px] text-neutral-600">↑↓ history</span></header>
		<div className="min-h-0 flex-1 overflow-y-auto p-4 text-[11px] leading-5">{entries.length === 0 && <div className="text-neutral-600"><p className="m-0">Verrazano Shell</p><p className="m-0">Type <span className="text-neutral-400">help</span> to see available commands.</p></div>}{entries.map((entry) => <div key={entry.id} className="mb-4"><p className="m-0 text-neutral-300"><span className="text-emerald-400">{entry.prompt}</span>$ {entry.command}</p>{entry.output && <pre className={`m-0 mt-1 whitespace-pre-wrap break-words ${entry.exitCode === 0 ? 'text-neutral-400' : 'text-rose-300'}`}>{entry.output}</pre>}</div>)}{running && <p className="m-0 animate-pulse text-neutral-500">Running…</p>}<div ref={endRef} /></div>
		<div className="flex shrink-0 items-center gap-2 border-t border-white/10 px-4 py-3 text-[11px]"><span className="text-emerald-400">{activeRoot?.name || 'workspace'}:/{cwd === '.' ? '' : cwd}</span><span className="text-neutral-400">$</span><input autoFocus value={line} onChange={(event) => setLine(event.target.value)} onKeyDown={handleKey} disabled={running} spellCheck={false} className="min-w-0 flex-1 bg-transparent text-neutral-200 outline-none placeholder:text-neutral-700" placeholder="Type a command" /></div>
	</section>;
}

function parseArgs(value: string) {
	return Array.from(value.matchAll(/"([^"]*)"|'([^']*)'|([^\s]+)/g), (match) => match[1] ?? match[2] ?? match[3]).filter(Boolean);
}

function normalizeCwd(current: string, next: string) {
	const parts = (next.startsWith('/') ? next : `${current}/${next}`).split('/').filter(Boolean);
	const normalized: string[] = [];
	for (const part of parts) part === '..' ? normalized.pop() : part !== '.' && normalized.push(part);
	return normalized.join('/') || '.';
}
