//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import {
	Activity01Icon,
	Brain01Icon,
	CodeIcon,
	ComputerIcon,
	DashboardSquare01Icon,
	FolderLibraryIcon,
	Logout01Icon,
	Settings01Icon,
	Target01Icon
} from '@hugeicons/core-free-icons';
import type { ConnectedAccount } from '../types';
import BrandMark from './BrandMark';

interface SidebarProps {
	currentTab: string;
	setCurrentTab: (tab: string) => void;
	accounts: ConnectedAccount[];
	onShowLandingPage?: () => void;
}

const primaryItems = [
	['desktop', 'Desktop', ComputerIcon],
	['dashboard', 'Workspace', DashboardSquare01Icon],
	['mission', 'Activity', Activity01Icon],
	['projects', 'Projects', FolderLibraryIcon],
	['plans', 'Plans', Target01Icon]
] as const;

const utilityItems = [
	['training', 'Training', Brain01Icon],
	['setup', 'OpenBridge', CodeIcon],
	['settings', 'Settings', Settings01Icon]
] as const;

export default function Sidebar({ currentTab, setCurrentTab, onShowLandingPage }: SidebarProps) {
	const logout = () => {
		localStorage.removeItem('openbridge_authenticated');
		onShowLandingPage?.();
	};

	const item = ([id, label, icon]: typeof primaryItems[number] | typeof utilityItems[number]) => <button key={id} onClick={() => setCurrentTab(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${currentTab === id ? 'bg-neutral-100 text-neutral-950' : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'}`}><HugeiconsIcon icon={icon} size={18} strokeWidth={1.7} />{label}</button>;

	return <aside className="flex h-screen w-60 shrink-0 select-none flex-col border-r border-neutral-200/70 bg-white">
		<div className="px-5 py-6"><button aria-label="Open Desktop" onClick={() => setCurrentTab('desktop')} className="rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-300"><BrandMark /></button></div>
		<nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">{primaryItems.map(item)}</nav>
		<div className="space-y-0.5 border-t border-neutral-100 px-3 pt-3">{utilityItems.map(item)}</div>
		<div className="px-4 py-3"><div className="rounded-xl bg-neutral-50 px-3 py-2.5"><p className="m-0 text-[10px] font-semibold text-neutral-700">Verra</p><p className="m-0 mt-0.5 text-[9px] text-neutral-400">Your AI collaborator</p></div></div>
		<div className="px-3 pb-3"><button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"><HugeiconsIcon icon={Logout01Icon} size={18} strokeWidth={1.7} />Log out</button></div>
	</aside>;
}
