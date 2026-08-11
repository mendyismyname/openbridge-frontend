//B"H

import { useState } from 'react';
import ComputerAccessPanel from './tools/ComputerAccessPanel';
import CredentialsVault from './tools/CredentialsVault';
import PreviewPanel from './tools/PreviewPanel';
import ToolCatalogPanel from './tools/ToolCatalogPanel';
import WorkflowPanel from './tools/WorkflowPanel';

type ToolSection = 'capabilities' | 'previews' | 'workflows' | 'computer' | 'credentials';

export default function ToolKeychainView() {
	const [section, setSection] = useState<ToolSection>('capabilities');
	const navigate = (tab: string) => window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab } }));

	return <main className="h-full overflow-y-auto bg-[#f7f7f8] px-5 py-6 lg:px-8">
		<div className="mx-auto max-w-6xl">
			<header><p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">OpenBridge</p><h1 className="m-0 mt-1 text-2xl font-semibold">Tools</h1></header>
			<nav className="mt-5 flex max-w-full gap-1 overflow-x-auto rounded-xl bg-white p-1">{(['capabilities', 'previews', 'workflows', 'computer', 'credentials'] as const).map((item) => <button key={item} onClick={() => setSection(item)} className={`shrink-0 rounded-lg px-3 py-2 text-[10px] font-semibold capitalize ${section === item ? 'bg-neutral-950 text-white' : 'text-neutral-500'}`}>{item}</button>)}</nav>
			<div className="mt-5">
				{section === 'capabilities' && <ToolCatalogPanel onOpenComputer={() => setSection('computer')} onOpenPreview={() => setSection('previews')} onOpenWorkflow={() => setSection('workflows')} onNavigate={navigate} />}
				{section === 'previews' && <PreviewPanel />}
				{section === 'workflows' && <WorkflowPanel />}
				{section === 'computer' && <ComputerAccessPanel />}
				{section === 'credentials' && <CredentialsVault />}
			</div>
		</div>
	</main>;
}
