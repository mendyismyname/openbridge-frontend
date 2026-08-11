//B"H
//Boruch Hashem
//Blessed is He

import { AiChat02Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { PanelRightClose, RefreshCw } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { appendThread } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import { ThreadMessage } from './activity/ActivityThreadParts';
import TaskProgressPanel from './activity/TaskProgressPanel';
import { latestTask } from './activity/taskProgress';
import { latestThreadDate, orderedThread } from './activity/threadTimeline';

interface ActivityRailProps {
	onCollapse?: () => void;
}

/**
 * Verra renders the authoritative bridge thread in true chronological order.
 * The Awtsmoos renews each receipt; Awtsmoos.com keeps source and sequence true.
 */
export default function ActivityRail({ onCollapse }: ActivityRailProps) {
	const { data, connected, refresh } = useDashboard();
	const [message, setMessage] = useState('');
	const [sending, setSending] = useState(false);
	const [refreshing, setRefreshing] = useState(false);
	const endRef = useRef<HTMLDivElement | null>(null);
	const thread = useMemo(() => orderedThread(data?.thread || [], 60), [data?.thread]);
	const activeTask = latestTask(data?.tasks || []);
	const latestDate = latestThreadDate(thread);
	const latestId = thread.at(-1)?.id;

	useEffect(() => {
		endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
	}, [latestId, activeTask?.status, activeTask?.logs?.length]);

	const openFile = (path: string) => {
		window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab: 'workspace' } }));
		window.setTimeout(() => window.dispatchEvent(new CustomEvent('openbridge:open-file', { detail: { path } })), 50);
	};
	const refreshNow = async () => {
		setRefreshing(true);
		try {
			await refresh();
		} finally {
			setRefreshing(false);
		}
	};
	const submit = async (event: FormEvent) => {
		event.preventDefault();
		const nextMessage = message.trim();
		if (!nextMessage || sending) return;
		setSending(true);
		try {
			await appendThread(nextMessage, 'user', 'message');
			setMessage('');
			await refresh();
		} finally {
			setSending(false);
		}
	};

	return (
		<aside className="flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] bg-[#0b0d10] text-white shadow-[0_30px_100px_rgba(0,0,0,.32)]">
			<header className="bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,.11),transparent_45%)] px-4 pb-4 pt-4">
				<div className="flex items-center gap-3">
					<span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[.06]"><HugeiconsIcon icon={AiChat02Icon} size={18} strokeWidth={1.65} /><span className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-[#0b0d10] ${connected ? 'bg-emerald-400' : 'bg-amber-300'}`} /></span>
					<div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h2 className="m-0 text-xs font-semibold">Verra</h2><span className="rounded-full bg-white/[.055] px-2 py-1 text-[7px] text-white/35">{connected ? 'Live' : 'Reconnecting'}</span></div><p className="m-0 mt-1 text-[8px] text-white/28">{latestDate ? `Latest receipt ${formatRelative(latestDate)}` : 'Waiting for the first bridge receipt'}</p></div>
					<button aria-label="Refresh Verra" onClick={() => void refreshNow()} className="rounded-xl p-2 text-white/30 hover:bg-white/[.05] hover:text-white"><RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} /></button>
					{onCollapse && <button aria-label="Close Verra" onClick={onCollapse} className="rounded-xl p-2 text-white/30 hover:bg-white/[.05] hover:text-white"><PanelRightClose className="h-4 w-4" /></button>}
				</div>
				<TaskProgressPanel task={activeTask} thread={thread} onOpenFile={openFile} />
			</header>

			<section className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
				{thread.length === 0 ? <EmptyThread /> : <div className="space-y-3">{thread.map((entry) => <ThreadMessage key={entry.id} entry={entry} />)}</div>}
				<div ref={endRef} aria-hidden="true" className="h-px" />
			</section>

			<form onSubmit={submit} className="p-3 pt-0">
				<div className="flex items-end gap-2 rounded-[1.25rem] bg-white/[.055] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,.04)] focus-within:bg-white/[.075]">
					<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={2} placeholder="Add direction to this thread…" className="min-h-[42px] flex-1 resize-none border-0 bg-transparent px-2 py-2 text-[10px] text-white outline-none placeholder:text-white/20" />
					<button type="submit" disabled={!message.trim() || sending} className="rounded-xl bg-white p-2.5 text-neutral-950 transition disabled:opacity-20"><HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={1.8} /></button>
				</div>
			</form>
		</aside>
	);
}

function EmptyThread() {
	return <div className="mx-auto mt-12 max-w-[15rem] text-center"><p className="m-0 text-xs font-semibold text-white/65">No bridge receipts yet.</p><p className="m-0 mt-2 text-[9px] leading-5 text-white/25">Start a Studio build or send a message. Verra will show the stored OpenBridge thread in chronological order.</p></div>;
}

function formatRelative(date: Date) {
	const seconds = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000));
	if (seconds < 10) return 'just now';
	if (seconds < 60) return `${seconds}s ago`;
	if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
	return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
