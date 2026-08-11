//B"H

import { useEffect, useState } from 'react';
import LandingSimulationDesktop from './LandingSimulationDesktop';
import LandingSimulationFiles from './LandingSimulationFiles';
import LandingSimulationStudio from './LandingSimulationStudio';

type SimulationView = 'desktop' | 'files' | 'studio';

const views: Array<{ id: SimulationView; label: string }> = [
	{ id: 'desktop', label: 'Desktop' },
	{ id: 'files', label: 'Files' },
	{ id: 'studio', label: 'Studio' }
];

export default function LandingWorkspaceSimulation() {
	const [active, setActive] = useState<SimulationView>('desktop');
	const [paused, setPaused] = useState(false);

	useEffect(() => {
		if (paused) return;
		const timer = window.setInterval(() => {
			setActive((current) => views[(views.findIndex((item) => item.id === current) + 1) % views.length].id);
		}, 4200);
		return () => window.clearInterval(timer);
	}, [paused]);

	return <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#090b0e] shadow-[0_40px_120px_rgba(0,0,0,.5)] backdrop-blur-xl">
		<header className="flex h-12 items-center justify-between border-b border-white/10 px-4"><div className="flex items-center gap-1">{views.map((view) => <button key={view.id} onClick={() => setActive(view.id)} className={`relative rounded-lg px-3 py-2 text-[9px] font-semibold transition ${active === view.id ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/60'}`}>{view.label}{active === view.id && <span className="absolute inset-x-3 -bottom-[1px] h-px bg-white/70" />}</button>)}</div><div className="flex items-center gap-2 text-[8px] text-white/30"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Live product preview</div></header>
		<div className="relative min-h-[29rem] overflow-hidden">{views.map((view) => <div key={view.id} className={`absolute inset-0 transition duration-700 ease-out ${active === view.id ? 'translate-x-0 opacity-100' : view.id === 'desktop' && active !== 'desktop' || view.id === 'files' && active === 'studio' ? '-translate-x-6 opacity-0 pointer-events-none' : 'translate-x-6 opacity-0 pointer-events-none'}`}>{view.id === 'desktop' ? <LandingSimulationDesktop /> : view.id === 'files' ? <LandingSimulationFiles /> : <LandingSimulationStudio />}</div>)}</div>
		<footer className="flex items-center gap-2 border-t border-white/10 px-4 py-3">{views.map((view) => <span key={view.id} className={`h-1 flex-1 rounded-full transition ${active === view.id ? 'bg-white/65' : 'bg-white/10'}`} />)}</footer>
	</div>;
}
