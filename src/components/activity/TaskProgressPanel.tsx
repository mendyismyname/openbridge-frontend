//B"H
//Boruch Hashem
//Blessed is He

import { CheckCircle2, CircleAlert, FileCode2, LoaderCircle } from 'lucide-react';
import type { DashboardEntry, DashboardTask } from '../../api/dashboardClient';
import { taskChangedFiles } from './taskProgress';
import { entriesForTask, threadContent } from './threadTimeline';

interface TaskProgressPanelProps {
	task?: DashboardTask;
	thread: DashboardEntry[];
	onOpenFile: (path: string) => void;
}

/**
 * Shows task facts from task state and matching thread receipts only. The
 * Awtsmoos renews every fact; Awtsmoos.com keeps inference visibly separate.
 */
export default function TaskProgressPanel({ task, thread, onOpenFile }: TaskProgressPanelProps) {
	if (!task) {
		return null;
	}

	const receipts = entriesForTask(thread, task.id);
	const latestReceipt = receipts.at(-1);
	const latestLog = [...(task.logs || [])].reverse().find((log) => log.trim());
	const files = taskChangedFiles(task);
	const presentation = statusPresentation(task.status);
	const StatusIcon = presentation.icon;

	return (
		<section className="mt-4 rounded-[1.25rem] bg-white/[.055] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,.04)]">
			<div className="flex items-start gap-3">
				<span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${presentation.iconClass}`}><StatusIcon className={`h-4 w-4 ${presentation.spin ? 'animate-spin' : ''}`} /></span>
				<div className="min-w-0 flex-1">
					<div className="flex items-start justify-between gap-3"><div><p className="m-0 text-[8px] font-semibold uppercase tracking-[.14em] text-white/25">Current work</p><p className="m-0 mt-1 truncate text-[10px] font-semibold text-white/78">{task.title}</p></div><span className="rounded-full bg-black/20 px-2 py-1 text-[7px] capitalize text-white/35">{task.status.replaceAll('_', ' ')}</span></div>
				<p className="m-0 mt-1 text-[8px] text-white/25">{task.action}</p>
			</div>
			</div>

			{latestReceipt && <Receipt label="Latest thread receipt" value={threadContent(latestReceipt)} />}
			{latestLog && latestLog.trim() !== threadContent(latestReceipt || {} as DashboardEntry) && <Receipt label="Latest execution output" value={latestLog.trim()} mono />}

			{files.length > 0 && (
				<div className="mt-3 pt-1">
					<p className="m-0 text-[8px] font-semibold uppercase tracking-[.14em] text-white/25">Changed files</p>
					<div className="mt-2 flex flex-wrap gap-1.5">
						{files.map((path) => (
							<button key={path} onClick={() => onOpenFile(path)} className="flex min-w-0 max-w-full items-center gap-1.5 rounded-lg bg-black/20 px-2 py-1.5 text-left text-[8px] text-white/45 transition hover:bg-white/[.08] hover:text-white/80"><FileCode2 className="h-3 w-3 shrink-0" /><span className="truncate">{path}</span></button>
						))}
					</div>
				</div>
			)}
		</section>
	);
}

function Receipt({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
	return <div className="mt-3 rounded-xl bg-black/15 px-3 py-2.5"><p className="m-0 text-[7px] font-semibold uppercase tracking-[.12em] text-white/20">{label}</p><p className={`m-0 mt-1.5 max-h-20 overflow-hidden whitespace-pre-wrap break-words text-[8px] leading-4 text-white/45 ${mono ? 'font-mono' : ''}`}>{value}</p></div>;
}

function statusPresentation(status: string) {
	if (status === 'completed') return { icon: CheckCircle2, iconClass: 'bg-emerald-400/10 text-emerald-300', spin: false };
	if (status === 'failed' || status === 'cancelled') return { icon: CircleAlert, iconClass: 'bg-rose-400/10 text-rose-300', spin: false };
	return { icon: LoaderCircle, iconClass: 'bg-amber-300/10 text-amber-200', spin: status === 'running' };
}
