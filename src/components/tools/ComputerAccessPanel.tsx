//B"H

import { useEffect, useState } from 'react';
import { loadComputerAccess, updateComputerAccess, type ComputerAccessSession } from '../../api/computerAccessClient';
import { useDashboard } from '../../hooks/useDashboard';
import ComputerAccessExamples from './ComputerAccessExamples';
import ComputerAccessList from './ComputerAccessList';
import ComputerAccessRequestForm from './ComputerAccessRequestForm';

export default function ComputerAccessPanel() {
	const { data, connected } = useDashboard();
	const [sessions, setSessions] = useState<ComputerAccessSession[]>([]);
	const [message, setMessage] = useState('');
	const devices = data?.devices || [];

	const refresh = async () => setSessions(await loadComputerAccess());
	useEffect(() => { void refresh().catch(() => setMessage('Could not load computer access requests.')); }, []);

	const changeStatus = async (id: string, status: 'approved' | 'paused' | 'revoked' | 'denied') => {
		try {
			await updateComputerAccess(id, status);
			setMessage(status === 'approved' ? 'Approved. The live screen remains off until you open the approved session.' : `Access ${status}.`);
			await refresh();
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'Could not update this request.');
		}
	};

	return <div className="mx-auto max-w-6xl space-y-8">
		<header className="flex flex-wrap items-start justify-between gap-5"><div><p className="m-0 text-[10px] font-semibold uppercase tracking-[.18em] text-neutral-400">Computer access</p><h1 className="m-0 mt-3 text-3xl font-semibold tracking-[-.04em]">Ask for only the screen access the task needs.</h1><p className="m-0 mt-3 max-w-2xl text-xs leading-6 text-neutral-500">Watch, mouse, and keyboard access are separate. Every request has a purpose, a target, and an expiry.</p></div><div className="flex items-center gap-2 text-[10px] font-semibold text-neutral-500"><span className={`h-2 w-2 rounded-full ${connected ? 'bg-emerald-500' : 'bg-amber-400'}`} />{connected ? `${devices.length} connected computer${devices.length === 1 ? '' : 's'}` : 'OpenBridge is offline'}</div></header>
		<ComputerAccessExamples />
		<div className="grid gap-8 xl:grid-cols-[22rem_minmax(0,1fr)]"><ComputerAccessRequestForm devices={devices} onCreated={refresh} onMessage={setMessage} /><ComputerAccessList sessions={sessions} onChange={changeStatus} /></div>
		{message && <p className="m-0 border-t border-neutral-200 pt-4 text-xs text-neutral-500">{message}</p>}
	</div>;
}
