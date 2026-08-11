//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Folder01Icon } from '@hugeicons/core-free-icons';
import { useEffect, useState } from 'react';
import { loadRoots, type WorkspaceRoot } from '../../api/workspaceClient';
import ConnectRootForm from './ConnectRootForm';
import RootCard from './RootCard';

export default function OpenBridgeRoots() {
	const [roots, setRoots] = useState<WorkspaceRoot[]>([]);
	const [loading, setLoading] = useState(true);
	const [message, setMessage] = useState('');

	const refresh = async () => {
		setLoading(true);
		try {
			setRoots(await loadRoots());
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'Could not load workspace access.');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => { void refresh(); }, []);

	return <section className="rounded-3xl bg-white p-5">
		<div className="flex items-start gap-3">
			<HugeiconsIcon icon={Folder01Icon} size={20} strokeWidth={1.7} className="mt-0.5 text-neutral-400" />
			<div><h2 className="m-0 text-sm font-semibold">Workspace access</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">Choose which folders Verrazano can read, edit, or use for approved commands.</p></div>
		</div>

		<div className="mt-5 space-y-3">
			{loading && <p className="rounded-2xl bg-neutral-50 p-5 text-xs text-neutral-400">Loading access…</p>}
			{!loading && roots.map((root) => <div key={root.id}><RootCard root={root} onRefresh={refresh} onMessage={setMessage} /></div>)}
		</div>

		<div className="mt-5"><ConnectRootForm onConnected={refresh} onMessage={setMessage} /></div>
		{message && <p className="m-0 mt-4 text-xs text-neutral-500">{message}</p>}
	</section>;
}
