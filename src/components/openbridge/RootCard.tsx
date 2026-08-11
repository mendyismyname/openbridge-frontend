//B"H

import {
	activateRoot,
	removeRoot,
	setDefaultRoot,
	updateRoot,
	type RootPermissions,
	type WorkspaceRoot
} from '../../api/workspaceClient';
import RootPermissionButtons from './RootPermissionButtons';

interface RootCardProps {
	root: WorkspaceRoot;
	onRefresh: () => Promise<void>;
	onMessage: (message: string) => void;
}

export default function RootCard({ root, onRefresh, onMessage }: RootCardProps) {
	const run = async (action: () => Promise<unknown>, success: string) => {
		try {
			await action();
			onMessage(success);
			await onRefresh();
		} catch (cause) {
			onMessage(cause instanceof Error ? cause.message : 'Could not update this workspace access.');
		}
	};

	const changePermissions = (permissions: RootPermissions) => run(
		() => updateRoot(root.id, { permissions }),
		`Updated access for ${root.name}.`
	);

	return <article className="rounded-2xl border border-neutral-200 p-4">
		<div className="flex flex-wrap items-start justify-between gap-3">
			<div className="min-w-0">
				<div className="flex flex-wrap items-center gap-2">
					<p className="m-0 truncate text-xs font-semibold">{root.name}</p>
					{root.isDefault && <span className="rounded-full border border-neutral-300 bg-white px-2 py-0.5 text-[9px] font-semibold text-neutral-600">Default</span>}
					{root.active && <span className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Open</span>}
				</div>
				<p className="m-0 mt-1 break-all text-[10px] text-neutral-400">{root.path}</p>
			</div>
			<div className="flex flex-wrap gap-2">
				{!root.active && <button onClick={() => void run(() => activateRoot(root.id), `Opened ${root.name}.`)} className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold hover:bg-neutral-50">Open</button>}
				{!root.isDefault && <button onClick={() => void run(() => setDefaultRoot(root.id), `${root.name} is now the default workspace.`)} className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold hover:bg-neutral-50">Make default</button>}
				{!root.isDefault && <button onClick={() => void run(() => removeRoot(root.id), `Removed access to ${root.name}.`)} className="px-2 text-[10px] font-semibold text-rose-600">Remove access</button>}
			</div>
		</div>
		<div className="mt-4"><RootPermissionButtons permissions={root.permissions} onChange={(permissions) => void changePermissions(permissions)} /></div>
	</article>;
}
