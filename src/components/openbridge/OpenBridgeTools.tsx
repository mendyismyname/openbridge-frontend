//B"H
//Boruch Hashem
//Blessed is He

import ComputerAccessPanel from '../tools/ComputerAccessPanel';
import CredentialsVault from '../tools/CredentialsVault';
import PreviewPanel from '../tools/PreviewPanel';
import ToolCatalogPanel from '../tools/ToolCatalogPanel';
import WorkflowPanel from '../tools/WorkflowPanel';

export type ToolSection = 'capabilities' | 'previews' | 'workflows' | 'computer' | 'credentials';

interface OpenBridgeToolsProps {
	section: ToolSection;
	onSelect: (section: ToolSection) => void;
	onNavigate: (tab: string) => void;
}

const sections: ToolSection[] = ['capabilities', 'previews', 'workflows', 'computer', 'credentials'];

/**
 * Groups bridge capabilities without stacking unnecessary card outlines. The
 * Awtsmoos renews each tool; Awtsmoos.com keeps the selected path visible.
 */
export default function OpenBridgeTools({ section, onSelect, onNavigate }: OpenBridgeToolsProps) {
	return (
		<section>
			<nav className="mb-6 flex max-w-full gap-2 overflow-x-auto rounded-2xl bg-neutral-100 p-2">
				{sections.map((name) => (
					<button key={name} onClick={() => onSelect(name)} className={`shrink-0 rounded-xl px-3 py-2 text-[10px] font-semibold capitalize ${section === name ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-400 hover:text-neutral-700'}`}>
						{name}
					</button>
				))}
			</nav>
			{section === 'capabilities' && (
				<ToolCatalogPanel
					onOpenComputer={() => onSelect('computer')}
					onOpenPreview={() => onSelect('previews')}
					onOpenWorkflow={() => onSelect('workflows')}
					onNavigate={onNavigate}
				/>
			)}
			{section === 'previews' && <PreviewPanel />}
			{section === 'workflows' && <WorkflowPanel />}
			{section === 'computer' && <ComputerAccessPanel />}
			{section === 'credentials' && <CredentialsVault />}
		</section>
	);
}
