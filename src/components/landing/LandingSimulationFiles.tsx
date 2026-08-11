//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import {
	File01Icon,
	Folder01Icon,
	FolderLibraryIcon
} from '@hugeicons/core-free-icons';

const rows = [
	{ name: 'src', type: 'folder', depth: 0 },
	{ name: 'components', type: 'folder', depth: 1 },
	{ name: 'ClientPortal.tsx', type: 'file', depth: 2 },
	{ name: 'styles.css', type: 'file', depth: 2 },
	{ name: 'public', type: 'folder', depth: 0 },
	{ name: 'brand-guide.pdf', type: 'file', depth: 1 }
];

export default function LandingSimulationFiles() {
	return <section className="grid h-full min-h-[29rem] bg-[#0c0f12] text-white sm:grid-cols-[13rem_minmax(0,1fr)]">
		<aside className="border-b border-white/10 p-4 sm:border-b-0 sm:border-r"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[.04]"><HugeiconsIcon icon={FolderLibraryIcon} size={17} strokeWidth={1.6} /></span><div><p className="m-0 text-[10px] font-semibold">client-website</p><p className="m-0 mt-1 text-[8px] text-white/30">Local workspace</p></div></div><div className="mt-5 space-y-0.5">{rows.map((row) => <div key={`${row.name}-${row.depth}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[9px] text-white/55" style={{ paddingLeft: `${8 + row.depth * 12}px` }}><HugeiconsIcon icon={row.type === 'folder' ? Folder01Icon : File01Icon} size={13} strokeWidth={1.55} className={row.type === 'folder' ? 'text-amber-400' : 'text-white/30'} /><span className="truncate">{row.name}</span></div>)}</div></aside>
		<main className="flex min-w-0 flex-col p-4 sm:p-5"><header className="flex items-center justify-between border-b border-white/10 pb-4"><div><p className="m-0 text-[9px] uppercase tracking-[.14em] text-white/25">OpenBridge mirror</p><p className="m-0 mt-1 text-xs font-semibold">ClientPortal.tsx</p></div><div className="flex items-center gap-2 text-[8px] text-white/35"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Synced</div></header><div className="min-h-0 flex-1 overflow-hidden pt-5 font-mono text-[9px] leading-5 text-white/40"><p><span className="text-sky-300">export default</span> <span className="text-white/65">function ClientPortal</span>() {'{'}</p><p className="pl-4"><span className="text-sky-300">return</span> (</p><p className="pl-8 text-white/60">&lt;main className=&quot;portal&quot;&gt;</p><p className="pl-12 text-emerald-300">&lt;ProjectUpdates /&gt;</p><p className="pl-12 text-emerald-300">&lt;Approvals /&gt;</p><p className="pl-12 text-emerald-300">&lt;PrivateFiles /&gt;</p><p className="pl-8 text-white/60">&lt;/main&gt;</p><p className="pl-4">);</p><p>{'}'}</p></div><div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">{[['Read', 'On'], ['Write', 'On'], ['Run', 'On']].map(([label, value]) => <div key={label}><p className="m-0 text-[8px] uppercase tracking-[.12em] text-white/25">{label}</p><p className="m-0 mt-1 text-[9px] font-semibold text-white/65">{value}</p></div>)}</div></main>
	</section>;
}
