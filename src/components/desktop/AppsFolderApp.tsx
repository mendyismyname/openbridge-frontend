//B"H
//Boruch Hashem
//Blessed is He

import { HugeiconsIcon } from '@hugeicons/react';
import { Link01Icon } from '@hugeicons/core-free-icons';
import { Copy, Monitor, MonitorOff, RotateCcw, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';
import {
	removeStudioApp,
	updateStudioApp,
	type StudioAppRecord
} from '../../api/studioAppsClient';
import { systemApps, type DesktopAppId } from './desktopCatalog';
import { welcomeFiles, type WelcomeFileId } from './welcome/welcomeFiles';

interface AppsFolderAppProps {
	apps: StudioAppRecord[];
	hiddenSystemApps: DesktopAppId[];
	hiddenWelcome: WelcomeFileId[];
	onAppsChange: (apps: StudioAppRecord[]) => void;
	onRestoreSystem: (id: DesktopAppId) => void;
	onRestoreWelcome: (id: WelcomeFileId) => void;
	onOpenSystem: (id: DesktopAppId) => void;
	onOpenWelcome: (id: WelcomeFileId) => void;
	onOpenPreview: (url: string) => void;
}

/**
 * Nothing removed from the desktop is lost. The Awtsmoos keeps every app in
 * possibility, and Awtsmoos.com gives the user a direct path to restore and
 * open the vessel in one deliberate action.
 */
export default function AppsFolderApp(props: AppsFolderAppProps) {
	const update = async (app: StudioAppRecord, changes: Partial<StudioAppRecord>) => {
		const next = await updateStudioApp(app.id, changes);
		props.onAppsChange(props.apps.map((item) => item.id === app.id ? next : item));
	};
	const remove = async (app: StudioAppRecord) => {
		await removeStudioApp(app.id);
		props.onAppsChange(props.apps.filter((item) => item.id !== app.id));
	};

	return (
		<div className="h-full overflow-y-auto bg-[#f5f5f2] p-5 sm:p-8">
			<div className="mx-auto max-w-5xl">
				<header><p className="m-0 text-[10px] font-semibold uppercase tracking-[.16em] text-neutral-400">Application library</p><h1 className="m-0 mt-2 text-3xl font-semibold tracking-[-.04em]">Apps</h1></header>
				<AppSection title="On desktop" apps={props.apps.filter((app) => app.onDesktop)} onUpdate={update} onRemove={remove} onOpen={props.onOpenPreview} />
				<AppSection title="Hidden from desktop" apps={props.apps.filter((app) => !app.onDesktop)} onUpdate={update} onRemove={remove} onOpen={props.onOpenPreview} />
				{props.hiddenSystemApps.length > 0 && <RestoreSection title="Hidden system apps">{props.hiddenSystemApps.map((id) => {
					const app = systemApps.find((item) => item.id === id);
					return app ? <RestoreRow key={id} label={app.name} onRestore={() => props.onRestoreSystem(id)} onOpen={() => { props.onRestoreSystem(id); props.onOpenSystem(id); }} /> : null;
				})}</RestoreSection>}
				{props.hiddenWelcome.length > 0 && <RestoreSection title="Hidden welcome files">{props.hiddenWelcome.map((id) => {
					const file = welcomeFiles.find((item) => item.id === id);
					return file ? <RestoreRow key={id} label={file.name} onRestore={() => props.onRestoreWelcome(id)} onOpen={() => { props.onRestoreWelcome(id); props.onOpenWelcome(id); }} /> : null;
				})}</RestoreSection>}
			</div>
		</div>
	);
}

function AppSection({ title, apps, onUpdate, onRemove, onOpen }: { title: string; apps: StudioAppRecord[]; onUpdate: (app: StudioAppRecord, changes: Partial<StudioAppRecord>) => Promise<void>; onRemove: (app: StudioAppRecord) => Promise<void>; onOpen: (url: string) => void }) {
	return <section className="mt-10"><div className="flex items-center justify-between border-b border-neutral-200 pb-3"><h2 className="m-0 text-sm font-semibold">{title}</h2><span className="text-[10px] text-neutral-400">{apps.length}</span></div>{apps.length === 0 ? <p className="m-0 py-6 text-xs text-neutral-400">No apps here.</p> : <div className="divide-y divide-neutral-200">{apps.map((app) => <article key={app.id} className="grid gap-4 py-4 sm:grid-cols-[1fr_auto] sm:items-center"><div className="flex min-w-0 items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-xs font-semibold text-white">{app.name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><h3 className="m-0 truncate text-xs font-semibold">{app.name}</h3><p className="m-0 mt-1 text-[9px] capitalize text-neutral-400">{app.status} · {app.visibility}</p></div></div><div className="flex flex-wrap gap-2"><AppActions app={app} onUpdate={onUpdate} onRemove={onRemove} onOpen={onOpen} /></div></article>)}</div>}</section>;
}

function AppActions({ app, onUpdate, onRemove, onOpen }: { app: StudioAppRecord; onUpdate: (app: StudioAppRecord, changes: Partial<StudioAppRecord>) => Promise<void>; onRemove: (app: StudioAppRecord) => Promise<void>; onOpen: (url: string) => void }) {
	return <>{app.previewUrl && <button onClick={() => onOpen(app.previewUrl)} className="flex items-center gap-2 rounded-lg bg-neutral-950 px-3 py-2 text-[10px] font-semibold text-white"><HugeiconsIcon icon={Link01Icon} size={13} strokeWidth={1.7} />Open</button>}<button onClick={() => void onUpdate(app, { onDesktop: !app.onDesktop })} className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[10px] font-semibold">{app.onDesktop ? <MonitorOff className="h-3.5 w-3.5" /> : <Monitor className="h-3.5 w-3.5" />}{app.onDesktop ? 'Remove' : 'Add'}</button><button onClick={() => void onUpdate(app, { visibility: app.visibility === 'public' ? 'private' : 'public' })} className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[10px] font-semibold">{app.visibility}</button>{app.visibility === 'public' && <button onClick={() => void navigator.clipboard.writeText(`${window.location.origin}/apps/${app.id}`)} className="rounded-lg border border-neutral-200 bg-white p-2"><Copy className="h-3.5 w-3.5" /></button>}<button onClick={() => void onRemove(app)} className="rounded-lg border border-neutral-200 bg-white p-2 hover:text-rose-600"><Trash2 className="h-3.5 w-3.5" /></button></>;
}

function RestoreSection({ title, children }: { title: string; children: ReactNode }) {
	return <section className="mt-10 border-t border-neutral-200 pt-6"><h2 className="m-0 text-sm font-semibold">{title}</h2><div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">{children}</div></section>;
}

function RestoreRow({ label, onRestore, onOpen }: { label: string; onRestore: () => void; onOpen: () => void }) {
	return <div className="flex items-center justify-between gap-4 py-3"><span className="text-xs font-medium">{label}</span><div className="flex gap-2"><button onClick={onRestore} className="flex items-center gap-2 px-3 py-2 text-[10px] font-semibold"><RotateCcw className="h-3.5 w-3.5" />Restore</button><button onClick={onOpen} className="rounded-lg bg-neutral-950 px-3 py-2 text-[10px] font-semibold text-white">Restore & open</button></div></div>;
}
