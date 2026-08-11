import { Monitor, Play, RefreshCw } from 'lucide-react';
import { createDeviceTask, type DashboardDevice } from '../../api/dashboardClient';

interface DevicesPanelProps {
	devices: DashboardDevice[];
	refresh: () => Promise<unknown>;
}

export default function DevicesPanel({ devices, refresh }: DevicesPanelProps) {
	const run = async (deviceId: string, action: string) => {
		await createDeviceTask(deviceId, action);
		await refresh();
	};

	return <div className="space-y-3">
		<div className="flex items-center justify-between">
			<div><h3 className="m-0 text-sm font-bold">Synced devices</h3><p className="m-0 mt-1 text-xs text-neutral-500">Endpoints currently visible to OpenBridge.</p></div>
			<button onClick={() => void refresh()} className="rounded-lg border border-neutral-200 p-2"><RefreshCw className="h-4 w-4" /></button>
		</div>
		{devices.length === 0 && <p className="rounded-xl border border-dashed border-neutral-300 p-4 text-xs text-neutral-500">No devices have checked in.</p>}
		{devices.map((device) => <article key={device.id} className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
			<div className="flex items-start justify-between gap-3">
				<div className="flex items-center gap-3"><div className="rounded-xl bg-neutral-100 p-2.5"><Monitor className="h-4 w-4" /></div><div><b className="text-sm">{device.name}</b><p className="m-0 mt-1 text-[11px] text-neutral-500">{device.platform} · {device.arch}</p></div></div>
				<span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-700">{device.status}</span>
			</div>
			<p className="mb-0 mt-3 text-[10px] text-neutral-400">Last seen {new Date(device.lastSeenAt).toLocaleString()}</p>
			<div className="mt-3 flex flex-wrap gap-2">{device.capabilities.map((action) => <button key={action} onClick={() => void run(device.id, action)} className="flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[10px] font-semibold"><Play className="h-3 w-3" />{action}</button>)}</div>
		</article>)}
	</div>;
}
