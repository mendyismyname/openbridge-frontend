//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Activity01Icon, ComputerIcon, PlayIcon, RefreshIcon } from '@hugeicons/core-free-icons';
import { createDeviceTask, type DashboardDevice } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import type { ConnectedAccount } from '../types';

interface ConnectedAccountsViewProps {
	accounts: ConnectedAccount[];
	onToggleAccount: (id: string) => void;
}

export default function ConnectedAccountsView(_props: ConnectedAccountsViewProps) {
	const { data, connected, refresh } = useDashboard();
	const devices = data?.devices || [];

	const runDeviceAction = async (device: DashboardDevice, action: string) => {
		await createDeviceTask(device.id, action);
		await refresh();
	};

	return <main className="h-full overflow-y-auto bg-[#f7f7f8] px-5 py-6 lg:px-8">
		<div className="mx-auto max-w-6xl">
			<header className="flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className="m-0 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-400">OpenBridge registry</p>
					<h1 className="m-0 mt-1 text-2xl font-semibold">Connections</h1>
					<p className="m-0 mt-2 text-sm text-neutral-500">Computers and environments currently available to Verrazano.</p>
				</div>
				<button onClick={() => void refresh()} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold">
					<HugeiconsIcon icon={RefreshIcon} size={16} strokeWidth={1.7} />
					Refresh
				</button>
			</header>

			<section className="mt-7 rounded-3xl bg-white p-5">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<HugeiconsIcon icon={Activity01Icon} size={19} strokeWidth={1.7} className="text-neutral-400" />
						<div><h2 className="m-0 text-sm font-semibold">Available computers</h2><p className="m-0 mt-1 text-xs text-neutral-500">Only live OpenBridge devices appear here.</p></div>
					</div>
					<span className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${connected ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{connected ? 'Live' : 'Polling'}</span>
				</div>
				<div className="mt-5 grid gap-4 lg:grid-cols-2">
					{devices.map((device) => <DeviceCard key={device.id} device={device} onRun={runDeviceAction} />)}
					{devices.length === 0 && <div className="rounded-2xl bg-neutral-50 p-8 text-center text-xs text-neutral-400">No computer has checked in yet.</div>}
				</div>
			</section>
		</div>
	</main>;
}

interface DeviceCardProps {
	key?: string;
	device: DashboardDevice;
	onRun: (device: DashboardDevice, action: string) => Promise<void>;
}

function DeviceCard({ device, onRun }: DeviceCardProps) {
	return <article className="rounded-2xl bg-neutral-50 p-4">
		<div className="flex items-start justify-between gap-3">
			<div className="flex min-w-0 items-center gap-3">
				<div className="rounded-xl bg-white p-2.5"><HugeiconsIcon icon={ComputerIcon} size={20} strokeWidth={1.7} /></div>
				<div className="min-w-0"><h3 className="m-0 truncate text-sm font-semibold">{device.name}</h3><p className="m-0 mt-1 truncate text-[10px] text-neutral-400">{device.platform} · {device.arch} · {device.version}</p></div>
			</div>
			<span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">{device.status}</span>
		</div>
		<p className="m-0 mt-4 text-[10px] text-neutral-400">Last seen {new Date(device.lastSeenAt).toLocaleString()}</p>
		<div className="mt-3 flex flex-wrap gap-2">{device.capabilities.map((action) => <button key={action} onClick={() => void onRun(device, action)} className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[10px] font-semibold"><HugeiconsIcon icon={PlayIcon} size={13} strokeWidth={1.8} />{action}</button>)}</div>
	</article>;
}
