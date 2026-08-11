//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { DashboardSquare01Icon, FolderLibraryIcon, Link01Icon, Settings01Icon, Target01Icon } from '@hugeicons/core-free-icons';

const destinations = [
	['Workspace', DashboardSquare01Icon, 'dashboard'],
	['Projects', FolderLibraryIcon, 'projects'],
	['Plans', Target01Icon, 'plans'],
	['Connections', Link01Icon, 'accounts'],
	['Settings', Settings01Icon, 'settings']
] as const;

export default function WorkspacePanel() {
	const openTab = (label: string, tab: string) => {
		const buttons = Array.from(document.querySelectorAll('button'));
		const target = buttons.find((button) => button.textContent?.trim().toLowerCase() === label.toLowerCase());
		if (target instanceof HTMLButtonElement) {
			target.click();
			return;
		}
		window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab } }));
	};

	return <div className="space-y-3">
		<div><h3 className="m-0 text-sm font-semibold">Verrazano</h3><p className="m-0 mt-1 text-xs text-neutral-500">Move between the main workspace surfaces.</p></div>
		<div className="divide-y divide-neutral-100 overflow-hidden rounded-2xl bg-white">{destinations.map(([label, icon, tab]) => <button key={tab} onClick={() => openTab(label, tab)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-neutral-50"><HugeiconsIcon icon={icon} size={18} strokeWidth={1.7} className="text-neutral-400" /><span className="text-xs font-semibold">{label}</span></button>)}</div>
	</div>;
}
