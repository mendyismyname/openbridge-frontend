//B"H
//Boruch Hashem
//Blessed is He

import { Cable, Download, FolderOpen, Monitor, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDashboard } from '../hooks/useDashboard';
import OpenBridgeConnections from './openbridge/OpenBridgeConnections';
import OpenBridgeInstallPanel from './openbridge/OpenBridgeInstallPanel';
import OpenBridgeQuickStart from './openbridge/OpenBridgeQuickStart';
import OpenBridgeRoots from './openbridge/OpenBridgeRoots';
import OpenBridgeTools, { type ToolSection } from './openbridge/OpenBridgeTools';

type OpenBridgeSection = 'overview' | 'roots' | 'connections' | 'tools' | 'install';

const sections = [
	{ id: 'overview' as const, label: 'Overview', copy: 'Bridge status and next steps', icon: Cable },
	{ id: 'roots' as const, label: 'Workspaces', copy: 'Folders and permissions', icon: FolderOpen },
	{ id: 'connections' as const, label: 'Computers', copy: 'Connected local devices', icon: Monitor },
	{ id: 'tools' as const, label: 'Tools', copy: 'Capabilities and previews', icon: Wrench },
	{ id: 'install' as const, label: 'Install', copy: 'Agent and setup commands', icon: Download }
];

/**
 * OpenBridge keeps all recovered roots, tools, and connection surfaces while
 * returning to a light rounded shell. The Awtsmoos renews every safe boundary.
 */
export default function SetupInstructionsView() {
	const { connected } = useDashboard();
	const [section, setSection] = useState<OpenBridgeSection>('overview');
	const [toolSection, setToolSection] = useState<ToolSection>('capabilities');

	useEffect(() => {
		const openSection = (event: Event) => {
			const detail = (event as CustomEvent<{ section?: OpenBridgeSection; toolSection?: ToolSection }>).detail;
			if (detail?.section) {
				setSection(detail.section);
			}
			if (detail?.toolSection) {
				setToolSection(detail.toolSection);
			}
		};
		window.addEventListener('openbridge:section', openSection);
		return () => window.removeEventListener('openbridge:section', openSection);
	}, []);

	const navigate = (tab: string) => {
		window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab } }));
	};
	const openVerra = () => {
		window.dispatchEvent(new CustomEvent('openbridge:open-verra'));
	};
	const selected = sections.find((item) => item.id === section) || sections[0];

	return (
		<main className="h-full min-h-0 bg-[#eef0f3] p-3 text-neutral-900">
			<div className="grid h-full min-h-0 overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(15,23,42,.09)] lg:grid-cols-[16rem_minmax(0,1fr)]">
				<aside className="bg-[#f3f4f6] p-4">
					<div className="rounded-2xl bg-white p-4 shadow-sm">
						<div className="flex items-center justify-between">
							<div><p className="m-0 text-[9px] font-semibold uppercase tracking-[.16em] text-neutral-400">Local access</p><h1 className="m-0 mt-2 text-sm font-semibold">OpenBridge</h1></div>
							<span className={`h-2.5 w-2.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-amber-400'}`} />
						</div>
						<p className="m-0 mt-3 text-[9px] leading-4 text-neutral-400">Selected folders and capabilities stay visible and reversible.</p>
					</div>
					<nav className="mt-4 space-y-2">
						{sections.map((item) => (
							<button key={item.id} onClick={() => setSection(item.id)} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition ${section === item.id ? 'bg-neutral-900 text-white shadow-lg' : 'text-neutral-500 hover:bg-white hover:text-neutral-900'}`}>
								<span className={`flex h-9 w-9 items-center justify-center rounded-xl ${section === item.id ? 'bg-white/10' : 'bg-white'}`}><item.icon className="h-4 w-4" /></span>
								<span><span className="block text-[11px] font-semibold">{item.label}</span><span className={`mt-1 block text-[8px] ${section === item.id ? 'text-white/40' : 'text-neutral-400'}`}>{item.copy}</span></span>
							</button>
						))}
					</nav>
				</aside>

				<section className="min-h-0 overflow-y-auto bg-[#fafafa]">
					<header className="flex min-h-16 items-center justify-between gap-4 bg-white px-5 py-4 sm:px-8">
						<div><h2 className="m-0 text-sm font-semibold">{selected.label}</h2><p className="m-0 mt-1 text-[9px] text-neutral-400">{connected ? 'Bridge connected' : 'Bridge not connected yet'}</p></div>
						<button onClick={openVerra} className="rounded-xl bg-neutral-900 px-4 py-2.5 text-[10px] font-semibold text-white shadow-sm">Open Verra</button>
					</header>
					<div className="mx-auto max-w-5xl p-5 sm:p-8">
						<div className="rounded-[1.75rem] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,.06)] sm:p-7">
							{section === 'overview' && <OpenBridgeQuickStart connected={connected} onInstall={() => setSection('install')} onWorkspaces={() => setSection('roots')} onOpenVerra={openVerra} />}
							{section === 'roots' && <OpenBridgeRoots />}
							{section === 'connections' && <OpenBridgeConnections />}
							{section === 'install' && <OpenBridgeInstallPanel />}
							{section === 'tools' && <OpenBridgeTools section={toolSection} onSelect={setToolSection} onNavigate={navigate} />}
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}
