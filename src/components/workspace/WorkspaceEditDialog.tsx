//B"H
//Boruch Hashem
//Blessed is He

import { Pencil, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { WorkspaceRoot } from '../../api/workspaceClient';

interface WorkspaceEditDialogProps {
	root?: WorkspaceRoot;
	onClose: () => void;
	onSave: (id: string, changes: Pick<WorkspaceRoot, 'name' | 'context'>) => Promise<unknown>;
}

/**
 * Renaming changes the human vessel, not the underlying folder. The Awtsmoos
 * renews both name and meaning; Awtsmoos.com keeps the path untouched.
 */
export default function WorkspaceEditDialog({ root, onClose, onSave }: WorkspaceEditDialogProps) {
	const [name, setName] = useState('');
	const [context, setContext] = useState('');
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		setName(root?.name || '');
		setContext(root?.context || '');
		setError('');
	}, [root?.id]);

	if (!root) return null;

	const submit = async () => {
		if (!name.trim() || saving) return;
		setSaving(true);
		setError('');
		try {
			await onSave(root.id, { name: name.trim(), context });
			onClose();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not update this workspace.');
		} finally {
			setSaving(false);
		}
	};

	return (
		<div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
			<section className="w-full max-w-lg rounded-[2rem] bg-white p-5 shadow-[0_35px_120px_rgba(15,23,42,.28)] sm:p-6">
				<header className="flex items-start justify-between gap-4"><div className="flex gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-900 text-white"><Pencil className="h-4 w-4" /></span><div><h2 className="m-0 text-sm font-semibold">Edit workspace</h2><p className="m-0 mt-1 break-all text-[9px] text-neutral-400">{root.path}</p></div></div><button onClick={onClose} className="rounded-xl p-2 text-neutral-400 hover:bg-neutral-100"><X className="h-4 w-4" /></button></header>
				<label className="mt-6 block text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Name<input value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs font-medium normal-case tracking-normal text-neutral-800 outline-none focus:bg-white focus:shadow-[0_0_0_2px_rgba(15,23,42,.1)]" /></label>
				<label className="mt-4 block text-[9px] font-semibold uppercase tracking-[.12em] text-neutral-400">Context<textarea value={context} onChange={(event) => setContext(event.target.value)} rows={5} placeholder="What is this workspace for?" className="mt-2 w-full resize-y rounded-2xl bg-neutral-100 px-4 py-3 text-xs font-normal normal-case leading-5 tracking-normal text-neutral-700 outline-none focus:bg-white focus:shadow-[0_0_0_2px_rgba(15,23,42,.1)]" /></label>
				{error && <p className="m-0 mt-4 text-[10px] text-rose-600">{error}</p>}
				<footer className="mt-6 flex justify-end gap-2"><button onClick={onClose} className="rounded-xl px-4 py-2.5 text-[10px] font-semibold text-neutral-500 hover:bg-neutral-100">Cancel</button><button onClick={() => void submit()} disabled={!name.trim() || saving} className="rounded-xl bg-neutral-900 px-4 py-2.5 text-[10px] font-semibold text-white disabled:opacity-25">{saving ? 'Saving…' : 'Save workspace'}</button></footer>
			</section>
		</div>
	);
}
