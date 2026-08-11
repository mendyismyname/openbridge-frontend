//B"H
//Boruch Hashem
//Blessed is He

import { HugeiconsIcon } from '@hugeicons/react';
import { Link01Icon } from '@hugeicons/core-free-icons';

/**
 * Settings are a small ledger of chosen behavior. The Awtsmoos renews every
 * choice; Awtsmoos.com keeps identity, automation, and permissions separated
 * so each can be understood before it is changed.
 */
export function ProfileForm({ value, onChange }: { value: Record<string, unknown>; onChange: (value: Record<string, unknown>) => void }) {
	const field = (key: string) => String(value[key] || '');
	const update = (key: string, next: string) => onChange({ ...value, [key]: next });
	return <section><SectionHeader title="Profile" copy="How Verra addresses you and frames work." /><div className="mt-5 grid gap-5 md:grid-cols-2"><Field label="Display name" value={field('displayName')} onChange={(next) => update('displayName', next)} /><Field label="Role" value={field('role')} onChange={(next) => update('role', next)} /><Field label="Timezone" value={field('timezone')} onChange={(next) => update('timezone', next)} /><Field label="Avatar URL" value={field('avatarUrl')} onChange={(next) => update('avatarUrl', next)} /></div></section>;
}

export function WorkspaceSettings({ value, onChange }: { value: Record<string, unknown>; onChange: (value: Record<string, unknown>) => void }) {
	const options = [
		['autoStart', 'Resume bridge work automatically', 'Continue eligible tasks after OpenBridge reconnects.'],
		['notifyOnCompletion', 'Completion notifications', 'Show a notification when a bridge task finishes.'],
		['includeCommandOutput', 'Include command output', 'Attach terminal output to Verra receipts.'],
		['threadSyncEnabled', 'Sync the Verra thread', 'Keep conversation and task updates synchronized.']
	];
	return <section><SectionHeader title="Workspace behavior" copy="Control automation, updates, and command receipts." /><div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">{options.map(([key, title, copy]) => <button key={key} onClick={() => onChange({ ...value, [key]: !Boolean(value[key]) })} className="flex w-full items-center justify-between gap-5 py-4 text-left"><span><span className="block text-xs font-semibold">{title}</span><span className="mt-1 block text-[10px] leading-5 text-neutral-500">{copy}</span></span><Switch enabled={Boolean(value[key])} /></button>)}</div></section>;
}

export function SecuritySettings({ onReset }: { onReset: () => void }) {
	return <section><SectionHeader title="Security and permissions" copy="Folder access and computer control remain explicit and reversible." /><div className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200"><div className="grid gap-4 py-5 sm:grid-cols-[2rem_1fr_auto] sm:items-center"><HugeiconsIcon icon={Link01Icon} size={18} strokeWidth={1.7} className="text-neutral-400" /><div><p className="m-0 text-xs font-semibold">OpenBridge permissions</p><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-500">Manage selected roots, Read, Write, Run, and consent sessions in OpenBridge.</p></div><button onClick={() => window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab: 'setup' } }))} className="bg-neutral-950 px-3 py-2 text-[10px] font-semibold text-white">Open OpenBridge</button></div><div className="grid gap-4 py-5 sm:grid-cols-[2rem_1fr_auto] sm:items-center"><span className="text-sm text-rose-500">×</span><div><p className="m-0 text-xs font-semibold">Reset local interface state</p><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-500">Clears local UI preferences without deleting bridge roots or project files.</p></div><button onClick={onReset} className="border border-rose-200 px-3 py-2 text-[10px] font-semibold text-rose-700">Reset</button></div></div></section>;
}

function SectionHeader({ title, copy }: { title: string; copy: string }) {
	return <div className="border-b border-neutral-200 pb-4"><h2 className="m-0 text-sm font-semibold">{title}</h2><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-500">{copy}</p></div>;
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
	return <label><span className="mb-1.5 block text-[8px] font-semibold uppercase tracking-[.14em] text-neutral-400">{label}</span><input value={value} onChange={(event) => onChange(event.target.value)} className="w-full border border-neutral-200 bg-white px-3 py-3 text-xs outline-none focus:border-neutral-500" /></label>;
}

function Switch({ enabled }: { enabled: boolean }) {
	return <span className={`relative h-5 w-9 shrink-0 rounded-full ${enabled ? 'bg-neutral-950' : 'bg-neutral-300'}`}><span className={`absolute top-1 h-3 w-3 rounded-full bg-white transition ${enabled ? 'left-5' : 'left-1'}`} /></span>;
}
