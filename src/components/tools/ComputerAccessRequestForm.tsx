//B"H

import { useState } from 'react';
import { createTask, type DashboardDevice } from '../../api/dashboardClient';
import { createComputerAccess, type ComputerAccessMode } from '../../api/computerAccessClient';

interface ComputerAccessRequestFormProps {
	devices: DashboardDevice[];
	onCreated: () => Promise<void>;
	onMessage: (message: string) => void;
}

const inputClass = 'w-full rounded-xl border-0 bg-neutral-100 px-3 py-3 text-xs outline-none';
const labelClass = 'mb-1.5 block text-[9px] font-semibold uppercase tracking-[.14em] text-neutral-400';

export default function ComputerAccessRequestForm({ devices, onCreated, onMessage }: ComputerAccessRequestFormProps) {
	const [target, setTarget] = useState('Current browser tab');
	const [purpose, setPurpose] = useState('');
	const [scope, setScope] = useState('One app or tab');
	const [minutes, setMinutes] = useState(30);
	const [mode, setMode] = useState<ComputerAccessMode>('watch');
	const [submitting, setSubmitting] = useState(false);

	const submit = async () => {
		if (!purpose.trim() || submitting) return;
		setSubmitting(true);
		try {
			await createComputerAccess({ target, purpose: purpose.trim(), scope, mode, durationMinutes: minutes });
			await createTask(`Computer access request: ${target} — ${purpose.trim()}`, 'approval', true);
			setPurpose('');
			onMessage('Request created. Approve it before opening live control.');
			await onCreated();
		} catch (cause) {
			onMessage(cause instanceof Error ? cause.message : 'Could not create this access request.');
		} finally {
			setSubmitting(false);
		}
	};

	return <section className="rounded-3xl bg-white p-5">
		<div><h2 className="m-0 text-sm font-semibold">1. Request access</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">Choose exactly what Verra may see or control, why, and for how long.</p></div>
		<div className="mt-5 space-y-3">
			<label><span className={labelClass}>Target</span><select value={target} onChange={(event) => setTarget(event.target.value)} className={inputClass}><option>Current browser tab</option><option>Current screen</option>{devices.map((device) => <option key={device.id}>{device.name}</option>)}</select></label>
			<label><span className={labelClass}>Purpose</span><textarea value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="What should Verra accomplish?" className={`${inputClass} h-24 resize-none`} /></label>
			<label><span className={labelClass}>Scope</span><select value={scope} onChange={(event) => setScope(event.target.value)} className={inputClass}><option>One app or tab</option><option>Current screen only</option><option>Browser session</option></select></label>
			<div className="grid grid-cols-2 gap-3"><label><span className={labelClass}>Access</span><select value={mode} onChange={(event) => setMode(event.target.value as ComputerAccessMode)} className={inputClass}><option value="watch">Watch only</option><option value="control">Mouse and keyboard</option></select></label><label><span className={labelClass}>Expires</span><select value={minutes} onChange={(event) => setMinutes(Number(event.target.value))} className={inputClass}><option value={15}>15 minutes</option><option value={30}>30 minutes</option><option value={60}>1 hour</option></select></label></div>
			<button onClick={() => void submit()} disabled={!purpose.trim() || submitting} className="w-full rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">{submitting ? 'Creating request…' : 'Create approval request'}</button>
		</div>
	</section>;
}
