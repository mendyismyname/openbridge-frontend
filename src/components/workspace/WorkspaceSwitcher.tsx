//B"H
//Boruch Hashem
//Blessed is He

import { Check, ChevronDown, FolderGit2, Pencil, Plus, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CreateWorkspaceInput, WorkspaceRoot } from '../../api/workspaceClient';
import WorkspaceCreateDialog from './WorkspaceCreateDialog';
import WorkspaceEditDialog from './WorkspaceEditDialog';

interface WorkspaceSwitcherProps {
	roots: WorkspaceRoot[];
	activeRootId: string;
	onChange: (id: string) => void;
	onCreate: (input: CreateWorkspaceInput) => Promise<unknown>;
	onUpdate: (id: string, changes: Partial<Pick<WorkspaceRoot, 'name' | 'context'>>) => Promise<unknown>;
}

/**
 * A workspace is a named boundary, not a native select. The Awtsmoos renews
 * each root; Awtsmoos.com makes switching, creating, and renaming deliberate.
 */
export default function WorkspaceSwitcher({ roots, activeRootId, onChange, onCreate, onUpdate }: WorkspaceSwitcherProps) {
	const [open, setOpen] = useState(false);
	const [creating, setCreating] = useState(false);
	const [editing, setEditing] = useState<WorkspaceRoot | undefined>();
	const containerRef = useRef<HTMLDivElement>(null);
	const activeRoot = roots.find((root) => root.id === activeRootId) || roots[0];

	useEffect(() => {
		const closeOutside = (event: MouseEvent) => {
			if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
		};
		const closeEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setOpen(false);
		};
		document.addEventListener('mousedown', closeOutside);
		window.addEventListener('keydown', closeEscape);
		return () => {
			document.removeEventListener('mousedown', closeOutside);
			window.removeEventListener('keydown', closeEscape);
		};
	}, []);

	return (
		<>
			<div ref={containerRef} className="relative">
				<button onClick={() => setOpen((value) => !value)} aria-expanded={open} className="flex w-full items-center gap-3 rounded-2xl bg-neutral-100 px-3 py-3 text-left transition hover:bg-neutral-200/80">
					<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-700 shadow-sm"><FolderGit2 className="h-4 w-4" /></span>
					<span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-neutral-800">{activeRoot?.name || 'Choose workspace'}</span><span className="mt-1 block truncate text-[9px] text-neutral-400">{workspaceSummary(activeRoot)}</span></span>
					<ChevronDown className={`h-4 w-4 shrink-0 text-neutral-400 transition ${open ? 'rotate-180' : ''}`} />
				</button>

				{open && (
					<div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl bg-white p-2 shadow-[0_22px_70px_rgba(15,23,42,.16)]">
						<div className="px-2 pb-2 pt-1"><p className="m-0 text-[8px] font-semibold uppercase tracking-[.14em] text-neutral-400">Switch workspace</p><p className="m-0 mt-1 text-[9px] text-neutral-400">Files, context, and permissions move together.</p></div>
						<div className="max-h-64 space-y-1 overflow-y-auto">{roots.map((root) => <WorkspaceRow key={root.id} root={root} active={root.id === activeRootId} onOpen={() => { onChange(root.id); setOpen(false); }} onEdit={() => { setEditing(root); setOpen(false); }} />)}</div>
						<div className="mt-2 grid grid-cols-2 gap-2 bg-neutral-50 p-2"><button onClick={() => { setCreating(true); setOpen(false); }} className="flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-3 py-2.5 text-[9px] font-semibold text-white"><Plus className="h-3.5 w-3.5" />New</button><button disabled={!activeRoot} onClick={() => { setEditing(activeRoot); setOpen(false); }} className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[9px] font-semibold text-neutral-600 shadow-sm disabled:opacity-30"><Pencil className="h-3.5 w-3.5" />Rename</button></div>
					</div>
				)}
			</div>
			<WorkspaceCreateDialog open={creating} onClose={() => setCreating(false)} onCreate={onCreate} />
			<WorkspaceEditDialog root={editing} onClose={() => setEditing(undefined)} onSave={onUpdate} />
		</>
	);
}

function WorkspaceRow({ root, active, onOpen, onEdit }: { root: WorkspaceRoot; active: boolean; onOpen: () => void; onEdit: () => void }) {
	return <div className={`flex items-center gap-2 rounded-xl px-2 py-1.5 ${active ? 'bg-neutral-900 text-white' : 'hover:bg-neutral-100'}`}><button onClick={onOpen} className="flex min-w-0 flex-1 items-center gap-3 text-left"><span className={`flex h-8 w-8 items-center justify-center rounded-lg ${active ? 'bg-white/10' : 'bg-neutral-100 text-neutral-500'}`}><FolderGit2 className="h-3.5 w-3.5" /></span><span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-[10px] font-semibold"><span className="truncate">{root.name}</span>{root.isDefault && <span className={`rounded-full px-1.5 py-0.5 text-[7px] uppercase tracking-wide ${active ? 'bg-white/10 text-white/60' : 'bg-neutral-200 text-neutral-500'}`}>Default</span>}</span><span className={`mt-1 flex items-center gap-1 text-[8px] ${active ? 'text-white/35' : 'text-neutral-400'}`}><ShieldCheck className="h-3 w-3" />{permissionLabel(root)} · {root.includedPaths?.length || 0} context paths</span></span>{active && <Check className="h-4 w-4 shrink-0 text-emerald-300" />}</button><button onClick={onEdit} aria-label={`Edit ${root.name}`} className={`rounded-lg p-1.5 ${active ? 'text-white/35 hover:bg-white/10 hover:text-white' : 'text-neutral-300 hover:bg-white hover:text-neutral-700'}`}><Pencil className="h-3 w-3" /></button></div>;
}

function workspaceSummary(root?: WorkspaceRoot) {
	if (!root) return 'No root connected';
	return root.context || root.path;
}

function permissionLabel(root: WorkspaceRoot) {
	return [root.permissions.read && 'Read', root.permissions.write && 'Write', root.permissions.run && 'Run'].filter(Boolean).join(' · ') || 'No permissions';
}
