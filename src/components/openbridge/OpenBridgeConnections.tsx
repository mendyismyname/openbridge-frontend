//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { ComputerIcon, PlayIcon, RefreshIcon } from '@hugeicons/core-free-icons';
import { createDeviceTask } from '../../api/dashboardClient';
import { useDashboard } from '../../hooks/useDashboard';

export default function OpenBridgeConnections() {
	const { data, connected, refresh } = useDashboard();
	const devices = data?.devices || [];

	const run = async (deviceId: string, action: string) => {
		await createDeviceTask(deviceId, action);
		await refresh();
	};

	return <section className="rounded-3xl bg-white p-5">
		<div className="flex items-start justify-between gap-4">
			<div><h2 className="m-0 text-sm font-semibold">Connected computers</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">Devices available through OpenBridge and the capabilities each one exposes.</p></div>
			<button onClick={() => void refresh()} className="flex items-center gap-2 rounded-xl bg-neutral-100 px-3 py-2 text-[10px] font-semibold"><HugeiconsIcon icon={RefreshIcon} size={14} strokeWidth={1.7} />Refresh</button>
		</div>
		<div className="mt-5 grid gap-3 lg:grid-cols-2">
			{devices.map((device) => <article key={device.id} className="rounded-2xl bg-neutral-50 p-4">
				<div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><div className="rounded-xl bg-white p-2.5"><HugeiconsIcon icon={ComputerIcon} size={19} strokeWidth={1.7} /></div><div className="min-w-0"><p className="m-0 truncate text-xs font-semibold">{device.name}</p><p className="m-0 mt-1 truncate text-[10px] text-neutral-400">{device.platform} · {device.arch}</p></div></div><span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">{device.status}</span></div>
				<div className="mt-4 flex flex-wrap gap-2">{device.capabilities.map((action) => <button key={action} onClick={() => void run(device.id, action)} className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[10px] font-semibold"><HugeiconsIcon icon={PlayIcon} size={13} strokeWidth={1.8} />{action}</button>)}</div>
			</article>)}
			{devices.length === 0 && <div className="rounded-2xl bg-neutral-50 p-8 text-center text-xs text-neutral-400">{connected ? 'No computers have checked in.' : 'Waiting for OpenBridge.'}</div>}
		</div>
	</section>;
}
