//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Activity01Icon, CodeIcon, FolderLibraryIcon, Key01Icon, Link01Icon, Target01Icon } from '@hugeicons/core-free-icons';
import { useMemo, useState } from 'react';
import { createTask } from '../../api/dashboardClient';
import { advancedCapabilities, primaryCapabilities, type ToolCapability } from './toolCatalog';

const icons = [FolderLibraryIcon, CodeIcon, Link01Icon, Activity01Icon, Key01Icon, Target01Icon];

interface ToolCatalogPanelProps {
	onOpenComputer: () => void;
	onOpenPreview: () => void;
	onOpenWorkflow: () => void;
	onNavigate: (tab: string) => void;
}

export default function ToolCatalogPanel({ onOpenComputer, onOpenPreview, onOpenWorkflow, onNavigate }: ToolCatalogPanelProps) {
	const [query, setQuery] = useState('');
	const [showAdvanced, setShowAdvanced] = useState(false);
	const [message, setMessage] = useState('');
	const items = useMemo(() => {
		const source = showAdvanced ? [...primaryCapabilities, ...advancedCapabilities] : primaryCapabilities;
		return source.filter((item) => `${item.name} ${item.description} ${item.group}`.toLowerCase().includes(query.toLowerCase()));
	}, [query, showAdvanced]);

	const run = async (item: ToolCapability) => {
		if (['browse-files', 'edit-code', 'virtual-files'].includes(item.id)) return onNavigate('dashboard');
		if (['share-preview', 'preview-access'].includes(item.id)) return onOpenPreview();
		if (['run-workflow', 'command-batch'].includes(item.id)) return onOpenWorkflow();
		if (item.id === 'computer-access') return onOpenComputer();
		if (['start-mission', 'mission-report'].includes(item.id)) return onNavigate('plans');
		if (item.id === 'remote-drive') return onNavigate('setup');
		await createTask(`${item.name}: ${item.description}`, item.risk === 'safe' ? 'agent-work' : 'approval', item.risk !== 'safe');
		setMessage(`${item.name} added to Verra’s queue.`);
	};

	return <section>
		<div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="m-0 text-sm font-semibold">Capabilities</h2><p className="m-0 mt-1 text-xs text-neutral-500">Choose an outcome. Verrazano opens the right workflow.</p></div><button onClick={() => setShowAdvanced((value) => !value)} className="rounded-xl bg-neutral-100 px-3 py-2 text-[10px] font-semibold">{showAdvanced ? 'Show essentials' : 'More actions'}</button></div>
		<div className="mt-4 rounded-xl bg-white px-4 py-3"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search capabilities" className="w-full bg-transparent text-xs outline-none" /></div>
		<div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{items.map((item, index) => <article key={item.id} className="rounded-2xl bg-white p-4"><div className="flex items-start justify-between gap-3"><HugeiconsIcon icon={icons[index % icons.length]} size={20} strokeWidth={1.65} className="text-neutral-400" /><Risk risk={item.risk} /></div><p className="m-0 mt-5 text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400">{item.group}</p><h3 className="m-0 mt-1 text-sm font-semibold">{item.name}</h3><p className="m-0 mt-2 min-h-10 text-xs leading-5 text-neutral-500">{item.description}</p><button onClick={() => void run(item)} className="mt-4 w-full rounded-xl bg-neutral-100 px-3 py-2.5 text-[11px] font-semibold hover:bg-neutral-950 hover:text-white">{item.action}</button></article>)}</div>
		{message && <p className="m-0 mt-4 text-xs text-neutral-500">{message}</p>}
	</section>;
}

function Risk({ risk }: { risk: ToolCapability['risk'] }) {
	const label = risk === 'safe' ? 'Ready' : risk === 'approval' ? 'Approval' : 'Restricted';
	const style = risk === 'safe' ? 'bg-emerald-50 text-emerald-700' : risk === 'approval' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700';
	return <span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${style}`}>{label}</span>;
}
