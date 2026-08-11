//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import {
	DashboardSquare01Icon,
	FolderLibraryIcon,
	Target01Icon
} from '@hugeicons/core-free-icons';

export default function LandingSimulationDesktop() {
	const apps = [
		{ icon: Target01Icon, label: 'Studio' },
		{ icon: FolderLibraryIcon, label: 'Files' },
		{ icon: DashboardSquare01Icon, label: 'Apps' }
	];

	return <section className="relative h-full min-h-[29rem] overflow-hidden bg-[radial-gradient(circle_at_25%_18%,#526577_0,#293540_34%,#10151a_100%)] p-5">
		<div className="absolute inset-0 bg-[linear-gradient(140deg,transparent,rgba(0,0,0,.35))]" />
		<div className="relative flex h-full flex-col">
			<header className="flex items-center justify-between text-[9px] text-white/55"><span>Verrazano Desktop</span><span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Bridge connected</span></header>
			<div className="mt-7 grid w-fit grid-cols-3 gap-4">{apps.map((app) => <div key={app.label} className="flex w-20 flex-col items-center gap-2 text-center"><span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-black/25 text-white shadow-lg backdrop-blur-lg"><HugeiconsIcon icon={app.icon} size={22} strokeWidth={1.55} /></span><span className="text-[9px] font-semibold text-white/75">{app.label}</span></div>)}</div>
			<div className="mt-auto grid gap-2 sm:grid-cols-2"><article className="rounded-2xl border border-white/12 bg-black/25 p-4 backdrop-blur-lg"><p className="m-0 text-[9px] uppercase tracking-[.14em] text-white/30">Focused workspace</p><p className="m-0 mt-2 text-xs font-semibold text-white">client-website</p><p className="m-0 mt-1 text-[9px] text-white/40">Read · Write · Run</p></article><article className="rounded-2xl border border-white/12 bg-black/25 p-4 backdrop-blur-lg"><p className="m-0 text-[9px] uppercase tracking-[.14em] text-white/30">Verra</p><p className="m-0 mt-2 text-xs font-semibold text-white">Ready for a task</p><p className="m-0 mt-1 text-[9px] text-white/40">Connected through OpenBridge</p></article></div>
		</div>
	</section>;
}
