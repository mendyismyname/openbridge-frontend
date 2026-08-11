//B"H

import type { ComputerAccessSession } from '../../api/computerAccessClient';

interface ComputerAccessListProps {
	sessions: ComputerAccessSession[];
	onChange: (id: string, status: 'approved' | 'paused' | 'revoked' | 'denied') => Promise<void>;
}

export default function ComputerAccessList({ sessions, onChange }: ComputerAccessListProps) {
	const active = sessions.filter((session) => !['revoked', 'denied', 'expired'].includes(session.status));

	const copySession = async (id: string) => {
		await navigator.clipboard.writeText(id);
	};

	return <section className="rounded-3xl bg-white p-5">
		<div><h2 className="m-0 text-sm font-semibold">2. Approve the session</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">Approval makes the session available to the local computer helper. Pause or revoke it at any time.</p></div>
		<div className="mt-4 divide-y divide-neutral-100">{active.map((session) => <article key={session.id} className="py-4">
			<div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex items-center gap-2"><p className="m-0 text-xs font-semibold">{session.target}</p><Status value={session.status} /></div><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">{session.purpose}</p><p className="m-0 mt-2 text-[10px] text-neutral-400">{session.mode === 'watch' ? 'Watch only' : 'Mouse and keyboard'} · {session.scope} · expires {new Date(session.expiresAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p></div></div>
			<div className="mt-3 flex flex-wrap gap-2">
				{session.status === 'awaiting_approval' && <><button onClick={() => void onChange(session.id, 'approved')} className="rounded-lg bg-neutral-950 px-3 py-1.5 text-[10px] font-semibold text-white">Approve</button><button onClick={() => void onChange(session.id, 'denied')} className="rounded-lg bg-neutral-100 px-3 py-1.5 text-[10px] font-semibold">Deny</button></>}
				{session.status === 'approved' && <><button onClick={() => void copySession(session.id)} className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold">Copy session ID</button><button onClick={() => void onChange(session.id, 'paused')} className="rounded-lg bg-neutral-100 px-3 py-1.5 text-[10px] font-semibold">Pause consent</button></>}
				{session.status === 'paused' && <button onClick={() => void onChange(session.id, 'approved')} className="rounded-lg bg-neutral-100 px-3 py-1.5 text-[10px] font-semibold">Resume consent</button>}
				<button onClick={() => void onChange(session.id, 'revoked')} className="px-2 text-[10px] font-semibold text-rose-600">Revoke</button>
			</div>
		</article>)}{active.length === 0 && <p className="py-8 text-center text-xs text-neutral-400">Create a request to begin.</p>}</div>
	</section>;
}

function Status({ value }: { value: ComputerAccessSession['status'] }) {
	const style = value === 'approved' ? 'bg-emerald-50 text-emerald-700' : value === 'paused' ? 'bg-amber-50 text-amber-700' : 'bg-neutral-100 text-neutral-500';
	const label = value === 'approved' ? 'Approved' : value.replaceAll('_', ' ');
	return <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold capitalize ${style}`}>{label}</span>;
}
