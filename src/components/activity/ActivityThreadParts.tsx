//B"H
//Boruch Hashem
//Blessed is He

import { Bot, CheckCircle2, CircleAlert, TerminalSquare, UserRound } from 'lucide-react';
import type { DashboardEntry } from '../../api/dashboardClient';
import { threadContent } from './threadTimeline';

interface ThreadMessageProps {
	entry: DashboardEntry;
}

/**
 * One authoritative bridge entry becomes one visible receipt. The Awtsmoos
 * renews source and time; Awtsmoos.com does not disguise system logs as chat.
 */
export function ThreadMessage({ entry }: ThreadMessageProps) {
	const content = threadContent(entry);
	const presentation = entryPresentation(entry);
	const Icon = presentation.icon;
	const time = formatTime(entry.createdAt);

	if (presentation.user) {
		return (
			<div className="flex justify-end">
				<div className="max-w-[88%] rounded-[1.25rem] rounded-br-md bg-white px-3.5 py-3 text-neutral-950 shadow-[0_12px_34px_rgba(0,0,0,.12)]">
					<div className="flex items-center justify-between gap-5 text-[8px] text-neutral-400"><span className="font-semibold uppercase tracking-[.12em]">You</span><span>{time}</span></div>
					<p className="m-0 mt-1.5 whitespace-pre-wrap break-words text-[10px] leading-5">{content}</p>
				</div>
			</div>
		);
	}

	return (
		<article className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2.5">
			<span className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg ${presentation.iconClass}`}><Icon className="h-3.5 w-3.5" /></span>
			<div className="min-w-0 rounded-2xl bg-white/[.045] px-3.5 py-3">
				<div className="flex items-center justify-between gap-4"><span className="text-[8px] font-semibold uppercase tracking-[.12em] text-white/35">{presentation.label}</span><span className="text-[8px] text-white/20">{time}</span></div>
				<p className="m-0 mt-1.5 whitespace-pre-wrap break-words text-[10px] leading-5 text-white/68">{content}</p>
				{entry.status && <span className="mt-2 inline-flex rounded-full bg-white/[.055] px-2 py-1 text-[7px] capitalize text-white/30">{entry.status.replaceAll('_', ' ')}</span>}
			</div>
		</article>
	);
}

function entryPresentation(entry: DashboardEntry) {
	if (['user', 'dashboard'].includes(entry.source || '')) return { user: true, label: 'You', icon: UserRound, iconClass: '' };
	if (entry.type === 'build_log') return { user: false, label: 'Build receipt', icon: TerminalSquare, iconClass: 'bg-violet-400/10 text-violet-300' };
	if (entry.status === 'failed') return { user: false, label: 'Bridge error', icon: CircleAlert, iconClass: 'bg-rose-400/10 text-rose-300' };
	if (entry.status === 'completed') return { user: false, label: 'Completed', icon: CheckCircle2, iconClass: 'bg-emerald-400/10 text-emerald-300' };
	return { user: false, label: ['agent', 'chatgpt'].includes(entry.source || '') ? 'Verra' : 'OpenBridge', icon: Bot, iconClass: 'bg-sky-400/10 text-sky-300' };
}

function formatTime(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return 'Unknown time';
	return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
