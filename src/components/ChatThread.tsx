//B"H
// Boruch Hashem
// Blessed is He
// A quiet thread leaves room for the user's words, while tools appear only when summoned with a slash.

import { Activity, MessageSquare, Wrench, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { appendThread, createTask } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import type { ChatMessage } from '../types';

interface ChatThreadProps {
	messages: ChatMessage[];
	onSendMessage: (text: string) => void;
	onActionSelect: (messageId: string, value: string) => void;
	onDeepLinkClick: (actionId: string) => void;
	activeDeepLinkId: string | null;
	onClose: () => void;
}

const tools = [
	{ command: '/task', label: 'Create task' },
	{ command: '/plan', label: 'Create plan task' },
	{ command: '/verify', label: 'Run verification task' }
];

export default function ChatThread({ onClose }: ChatThreadProps) {
	const { data, connected, refresh } = useDashboard();
	const [input, setInput] = useState('');
	const [sending, setSending] = useState(false);
	const [error, setError] = useState('');
	const tasks = data?.tasks || [];
	const active = tasks.filter((task) => ['queued', 'running', 'awaiting_agent', 'awaiting_approval'].includes(task.status));
	const working = active.some((task) => task.status === 'running');
	const history = useMemo(() => [...(data?.thread || [])].reverse().slice(0, 30), [data?.thread]);
	const showTools = input.startsWith('/');

	const send = async () => {
		const value = input.trim();
		if (!value || sending) return;
		setSending(true);
		setError('');
		try {
			const [command, ...rest] = value.split(' ');
			const title = rest.join(' ').trim() || value;
			const action = command === '/verify' ? 'api-smoke' : 'agent-work';
			await appendThread(value);
			await createTask(command.startsWith('/') ? title : value, action, command === '/verify');
			setInput('');
			await refresh();
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : 'Could not create task.');
		} finally {
			setSending(false);
		}
	};

	return (
		<aside className="flex h-full w-full flex-col bg-white xl:w-[360px]">
			<header className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
				<div>
					<p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">Agent thread</p>
					<h2 className="m-0 mt-1 text-sm font-bold">OpenBridge Chat</h2>
				</div>
				<button onClick={onClose} className="rounded-lg p-2 hover:bg-neutral-100"><X className="h-4 w-4" /></button>
			</header>
			<div className={`border-b px-4 py-3 text-xs ${working ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 'border-neutral-200 bg-neutral-50 text-neutral-500'}`}>
				<div className="flex items-center gap-2"><Activity className={`h-4 w-4 ${working ? 'animate-pulse' : ''}`} /><strong>{working ? 'Agent is actively working' : active.length ? `${active.length} items await action` : 'Agent queue is clear'}</strong></div>
				<p className="mb-0 mt-1">You can send more feedback before this thread closes.</p>
			</div>
			<div className="flex-1 space-y-3 overflow-y-auto p-4">
				{history.map((entry) => <article key={entry.id} className="rounded-2xl border border-neutral-200 p-3"><div className="flex items-center gap-2 text-[10px] font-bold uppercase text-neutral-400"><MessageSquare className="h-3 w-3" />{entry.source || 'workspace'}</div><p className="mb-0 mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-700">{entry.message || entry.title || entry.summary}</p></article>)}
				{history.length === 0 && <p className="rounded-2xl bg-neutral-50 p-5 text-center text-xs text-neutral-500">No thread updates yet.</p>}
			</div>
			<div className="relative border-t border-neutral-200 p-4">
				{showTools && <div className="absolute bottom-full left-4 right-4 mb-2 rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">{tools.filter((tool) => tool.command.startsWith(input.split(' ')[0])).map((tool) => <button key={tool.command} onClick={() => setInput(`${tool.command} `)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs hover:bg-neutral-100"><Wrench className="h-3.5 w-3.5" /><span><b>{tool.command}</b> · {tool.label}</span></button>)}</div>}
				<textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void send(); } }} placeholder="Message the agent. Type / for tools." className="h-24 w-full resize-none rounded-2xl border border-neutral-200 p-3 text-sm outline-none focus:border-neutral-500" />
				{error && <p className="mb-0 mt-2 text-xs text-rose-600">{error}</p>}
				<div className="mt-2 flex items-center justify-between"><span className="text-[10px] text-neutral-400">{connected ? 'Live updates connected' : 'Polling for updates'}</span><button disabled={!input.trim() || sending} onClick={() => void send()} className="rounded-xl bg-neutral-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40">{sending ? 'Sending…' : 'Send'}</button></div>
			</div>
		</aside>
	);
}
