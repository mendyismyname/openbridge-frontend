//B"H
//Boruch Hashem
//Blessed is He

import { FolderPlus, X } from 'lucide-react';
import { useState } from 'react';
import type { CreateWorkspaceInput, RootPermissions } from '../../api/workspaceClient';
import RootFolderPicker from '../openbridge/RootFolderPicker';
import RootPermissionButtons from '../openbridge/RootPermissionButtons';
import WorkspacePathPicker from './WorkspacePathPicker';

interface WorkspaceCreateDialogProps {
	open: boolean;
	onClose: () => void;
	onCreate: (input: CreateWorkspaceInput) => Promise<unknown>;
}

const defaultPermissions: RootPermissions = { read: true, write: true, run: false };

/**
 * Creates a named workspace with explicit folder, context, and priority paths.
 * The Awtsmoos renews the whole vessel; Awtsmoos.com records its boundaries.
 */
export default function WorkspaceCreateDialog({ open, onClose, onCreate }: WorkspaceCreateDialogProps) {
	const [pickerOpen, setPickerOpen] = useState(false);
	const [name, setName] = useState('');
	const [folderPath, setFolderPath] = useState('');
	const [context, setContext] = useState('');
	const [includedPaths, setIncludedPaths] = useState<string[]>([]);
	const [permissions, setPermissions] = useState(defaultPermissions);
	const [makeDefault, setMakeDefault] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState('');

	if (!open) return null;

	const chooseFolder = (path: string) => {
		setFolderPath(path);
		setName((current) => current || path.split('/').filter(Boolean).at(-1) || 'Workspace');
		setIncludedPaths([]);
		setPickerOpen(false);
	};
	const submit = async () => {
		if (!name.trim() || !folderPath || saving) return;
		setSaving(true);
		setError('');
		try {
			await onCreate({ name: name.trim(), path: folderPath, context, includedPaths, permissions, makeDefault });
			onClose();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not create this workspace.');
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
			<section className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white p-5 shadow-[0_35px_120px_rgba(15,23,42,.28)] sm:p-6">
				<header className="flex items-start justify-between gap-4"><div className="flex gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-900 text-white"><FolderPlus className="h-4 w-4" /></span><div><h2 className="m-0 text-sm font-semibold">New workspace</h2><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-400">Name the workspace, choose its folder, and add the context Verra should prioritize.</p></div></div><button onClick={onClose} className="rounded-xl p-2 text-neutral-400 hover:bg-neutral-100"><X className="h-4 w-4" /></button></header>
				<div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Product workspace" className="mt-2 w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs font-medium normal-case tracking-normal text-neutral-800 outline-none focus:bg-white focus:shadow-[0_0_0_2px_rgba(15,23,42,.1)]" /></label><div><p className="m-0 text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Folder</p><button onClick={() => setPickerOpen(true)} className="mt-2 flex w-full items-center justify-between rounded-xl bg-neutral-100 px-3 py-3 text-left text-xs text-neutral-600"><span className="truncate">{folderPath || 'Choose local folder'}</span><FolderPlus className="h-4 w-4 shrink-0" /></button></div></div>
			<label className="mt-4 block text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Context<textarea value={context} onChange={(event) => setContext(event.target.value)} rows={4} placeholder="Describe what this workspace contains, current priorities, constraints, and what Verra should pay attention to." className="mt-2 w-full resize-y rounded-2xl bg-neutral-100 px-4 py-3 text-xs font-normal normal-case leading-5 tracking-normal text-neutral-700 outline-none focus:bg-white focus:shadow-[0_0_0_2px_rgba(15,23,42,.1)]" /></label>
				{folderPath && <div className="mt-4"><WorkspacePathPicker rootPath={folderPath} selectedPaths={includedPaths} onChange={setIncludedPaths} /></div>}
				<div className="mt-4"><p className="m-0 mb-2 text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Permissions</p><RootPermissionButtons permissions={permissions} onChange={setPermissions} /></div>
				<label className="mt-4 flex items-center gap-3 rounded-xl bg-neutral-100 px-3 py-3 text-[10px] text-neutral-600"><input type="checkbox" checked={makeDefault} onChange={(event) => setMakeDefault(event.target.checked)} />Make this the default workspace</label>
				{error && <p className="m-0 mt-4 text-[10px] text-rose-600">{error}</p>}
				<footer className="mt-6 flex justify-end gap-2"><button onClick={onClose} className="rounded-xl px-4 py-2.5 text-[10px] font-semibold text-neutral-500 hover:bg-neutral-100">Cancel</button><button onClick={() => void submit()} disabled={!name.trim() || !folderPath || saving} className="rounded-xl bg-neutral-900 px-4 py-2.5 text-[10px] font-semibold text-white disabled:opacity-25">{saving ? 'Creating…' : 'Create workspace'}</button></footer>
			</section>
			<RootFolderPicker open={pickerOpen} initialPath={folderPath || undefined} onClose={() => setPickerOpen(false)} onSelect={chooseFolder} />
		</div>
	);
}
