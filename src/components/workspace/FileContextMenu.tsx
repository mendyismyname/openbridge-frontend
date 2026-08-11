//B"H

import type { WorkspaceEntry } from '../../api/workspaceClient';
import { duplicateWorkspaceEntry, renameWorkspaceEntry, trashWorkspaceEntry } from '../../api/workspaceClient';

interface FileContextMenuProps {
	entry: WorkspaceEntry;
	rootId: string;
	writable: boolean;
	x: number;
	y: number;
	onClose: () => void;
	onChanged: () => Promise<void>;
	onOpen: () => void;
	onPreview: () => void;
	onMessage: (message: string) => void;
}

export default function FileContextMenu(props: FileContextMenuProps) {
	const { entry, rootId, writable, x, y, onClose, onChanged, onOpen, onPreview, onMessage } = props;

	const run = async (action: () => Promise<unknown>, success: string) => {
		try {
			await action();
			onMessage(success);
			await onChanged();
		} catch (cause) {
			onMessage(cause instanceof Error ? cause.message : 'The file action failed.');
		} finally {
			onClose();
		}
	};

	const rename = () => {
		const newName = window.prompt('Rename item', entry.name);
		if (!newName || newName === entry.name) return onClose();
		void run(() => renameWorkspaceEntry(entry.path, newName, rootId), `Renamed to ${newName}.`);
	};

	const trash = () => {
		if (!window.confirm(`Move “${entry.name}” to OpenBridge Trash?`)) return onClose();
		void run(() => trashWorkspaceEntry(entry.path, rootId), `Moved ${entry.name} to trash.`);
	};

	const manageAccess = () => {
		window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab: 'setup' } }));
		onClose();
	};

	return <><button aria-label="Close file menu" onClick={onClose} className="fixed inset-0 z-40 cursor-default" /><div className="fixed z-50 w-52 rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-2xl" style={{ left: Math.min(x, window.innerWidth - 220), top: Math.min(y, window.innerHeight - 310) }}>
		<MenuButton label="Open" onClick={() => { onOpen(); onClose(); }} />
		{entry.type === 'file' && <MenuButton label="Preview" onClick={() => { onPreview(); onClose(); }} />}
		<MenuButton label="Copy path" onClick={() => { void navigator.clipboard.writeText(entry.path); onMessage('Path copied.'); onClose(); }} />
		<div className="my-1 border-t border-neutral-100" />
		<MenuButton label="Duplicate" disabled={!writable} onClick={() => void run(() => duplicateWorkspaceEntry(entry.path, rootId), `Duplicated ${entry.name}.`)} />
		<MenuButton label="Rename" disabled={!writable} onClick={rename} />
		<MenuButton label="Move to trash" danger disabled={!writable} onClick={trash} />
		<div className="my-1 border-t border-neutral-100" />
		<MenuButton label="Manage or remove access" onClick={manageAccess} />
	</div></>;
}

function MenuButton({ label, onClick, disabled, danger }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
	return <button disabled={disabled} onClick={onClick} className={`w-full rounded-xl px-3 py-2 text-left text-[11px] font-medium disabled:opacity-30 ${danger ? 'text-rose-600 hover:bg-rose-50' : 'text-neutral-700 hover:bg-neutral-100'}`}>{label}</button>;
}
