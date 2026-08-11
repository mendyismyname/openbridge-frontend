/**
 * B"H
 *
 * @fileoverview Renders Studio projects as clean rounded preview widgets.
 * It never mutates projects or executes builds.
 *
 * The Awtsmoos creates each project and status anew. Awtsmoos.com keeps the
 * workstream, preview, and next action visible inside one calm vessel.
 */

import { Add01Icon, Link01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { AppWindow, LoaderCircle, MessageCircleMore } from 'lucide-react';
import type { DashboardTask } from '../../../api/dashboardClient';
import type { StudioAppRecord } from '../../../api/studioAppsClient';
import { extractPreviewUrl } from './studioBuildRequest';

interface StudioProjectListProps {
	apps: StudioAppRecord[];
	tasks: DashboardTask[];
	onOpenPreview: (url: string) => void;
}

export default function StudioProjectList({ apps, tasks, onOpenPreview }: StudioProjectListProps) {
	const openVerra = () => window.dispatchEvent(new CustomEvent('openbridge:open-verra'));

	return (
		<aside className="min-h-0 overflow-y-auto bg-[#0b0d10] p-3">
			<div className="flex items-center justify-between px-2 py-2">
				<div><h2 className="m-0 text-[11px] font-semibold text-white">Projects</h2><p className="m-0 mt-1 text-[8px] text-white/25">Built through Verra</p></div>
				<span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[.045] text-white/45"><HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={1.6} /></span>
			</div>

			<div className="mt-3 space-y-3">
				{apps.map((app) => {
					const task = tasks.find((item) => item.sourceId === app.id);
					const previewUrl = app.previewUrl || extractPreviewUrl(task);
					const status = app.status || task?.status || 'queued';
					const ready = Boolean(previewUrl);

					return (
						<article key={app.id} className="rounded-2xl bg-white/[.035] p-2 transition hover:bg-white/[.055]">
							<button onClick={() => ready ? onOpenPreview(previewUrl) : openVerra()} className="block w-full text-left">
								<div className="flex h-24 items-center justify-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_70%_25%,rgba(82,124,255,.23),transparent_45%),linear-gradient(145deg,#181c24,#0d0f13)]">
									{ready ? <AppWindow className="h-7 w-7 text-white/45" /> : <LoaderCircle className="h-6 w-6 animate-spin text-amber-300/70" />}
								</div>
								<div className="flex items-start justify-between gap-3 px-2 pb-1 pt-3">
									<div className="min-w-0"><p className="m-0 truncate text-[10px] font-semibold text-white/78">{app.name}</p><p className="m-0 mt-1 truncate text-[8px] text-white/25">{app.framework || 'Studio app'} · {status.replaceAll('_', ' ')}</p></div>
									<span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${ready ? 'bg-emerald-400' : status === 'failed' ? 'bg-rose-400' : 'bg-amber-300'}`} />
								</div>
							</button>
							<div className="mt-1 flex gap-1 px-1 pb-1">
								<button onClick={() => ready ? onOpenPreview(previewUrl) : openVerra()} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/[.05] px-2 py-2 text-[8px] font-semibold text-white/45 hover:bg-white/[.08] hover:text-white/70"><HugeiconsIcon icon={ready ? Link01Icon : Add01Icon} size={12} strokeWidth={1.6} />{ready ? 'Open preview' : 'View build'}</button>
								<button onClick={openVerra} aria-label="Open Verra workstream" className="rounded-xl bg-white/[.05] p-2 text-white/35 hover:bg-white/[.08] hover:text-white/70"><MessageCircleMore className="h-3.5 w-3.5" /></button>
							</div>
						</article>
					);
				})}
				{apps.length === 0 && <StudioProjectEmpty />}
			</div>
		</aside>
	);
}

function StudioProjectEmpty() {
	return (
		<div className="rounded-2xl bg-white/[.03] p-5 text-center">
			<span className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[.05] text-white/25"><AppWindow className="h-4 w-4" /></span>
			<p className="m-0 mt-4 text-[10px] font-semibold text-white/55">No Studio apps yet</p>
			<p className="m-0 mt-2 text-[8px] leading-4 text-white/25">Describe an app in the composer. Its build and preview will appear here.</p>
		</div>
	);
}
