//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Folder01Icon } from '@hugeicons/core-free-icons';
import { useState } from 'react';
import { createRoot, type RootPermissions } from '../../api/workspaceClient';
import RootFolderPicker from './RootFolderPicker';
import RootPermissionButtons from './RootPermissionButtons';

interface ConnectRootFormProps {
	onConnected: () => Promise<void>;
	onMessage: (message: string) => void;
}

const initialPermissions: RootPermissions = { read: true, write: false, run: false };

export default function ConnectRootForm({ onConnected, onMessage }: ConnectRootFormProps) {
	const [pickerOpen, setPickerOpen] = useState(false);
	const [folderPath, setFolderPath] = useState('');
	const [name, setName] = useState('');
	const [permissions, setPermissions] = useState(initialPermissions);
	const [makeDefault, setMakeDefault] = useState(false);
	const [connecting, setConnecting] = useState(false);

	const chooseFolder = (selectedPath: string) => {
		setFolderPath(selectedPath);
		setName(selectedPath.split('/').filter(Boolean).at(-1) || 'Workspace');
		setPickerOpen(false);
	};

	const connect = async () => {
		if (!folderPath.trim() || connecting) return;
		setConnecting(true);
		try {
			await createRoot({ name: name.trim(), path: folderPath.trim(), permissions, makeDefault });
			onMessage(`${name || 'Workspace'} access added.`);
			setFolderPath('');
			setName('');
			setPermissions(initialPermissions);
			setMakeDefault(false);
			await onConnected();
		} catch (cause) {
			onMessage(cause instanceof Error ? cause.message : 'Could not add workspace access.');
		} finally {
			setConnecting(false);
		}
	};

	return <section className="rounded-2xl bg-neutral-50 p-4">
		<div className="flex flex-wrap items-start justify-between gap-4">
			<div><h3 className="m-0 text-xs font-semibold">Add workspace access</h3><p className="m-0 mt-1 text-[10px] leading-4 text-neutral-500">Choose a folder, then grant only the capabilities Verrazano needs.</p></div>
			<button onClick={() => setPickerOpen(true)} className="flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100"><HugeiconsIcon icon={Folder01Icon} size={16} strokeWidth={1.8} />Choose folder</button>
		</div>

		{folderPath && <div className="mt-4 rounded-xl bg-white p-3"><p className="m-0 text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400">Selected workspace</p><p className="m-0 mt-1 break-all text-xs font-semibold">{folderPath}</p><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Workspace name" className="mt-3 w-full rounded-xl bg-neutral-100 px-3 py-2.5 text-xs outline-none" /></div>}

		<details className="mt-4"><summary className="text-[10px] font-semibold text-neutral-500">Enter a path instead</summary><input value={folderPath} onChange={(event) => setFolderPath(event.target.value)} placeholder="/Users/you/Projects/my-app" className="mt-2 w-full rounded-xl bg-white px-3 py-2.5 text-xs outline-none" /></details>

		<div className="mt-4"><p className="m-0 mb-2 text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400">Access</p><RootPermissionButtons permissions={permissions} onChange={setPermissions} /></div>
		<label className="mt-4 flex items-start gap-3 rounded-xl bg-white p-3"><input type="checkbox" checked={makeDefault} onChange={(event) => setMakeDefault(event.target.checked)} className="mt-0.5" /><span><span className="block text-[10px] font-semibold">Open this workspace by default</span><span className="mt-1 block text-[9px] text-neutral-400">New work begins here unless you choose another workspace.</span></span></label>
		<button onClick={() => void connect()} disabled={!folderPath.trim() || connecting} className="mt-4 w-full rounded-xl bg-neutral-900 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">{connecting ? 'Adding access…' : 'Add workspace access'}</button>
		<RootFolderPicker open={pickerOpen} initialPath={folderPath || undefined} onClose={() => setPickerOpen(false)} onSelect={chooseFolder} />
	</section>;
}
