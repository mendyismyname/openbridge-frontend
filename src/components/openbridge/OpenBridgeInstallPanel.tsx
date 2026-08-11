//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { ComputerIcon } from '@hugeicons/core-free-icons';
import { useState } from 'react';
import { createTask } from '../../api/dashboardClient';
import { useDashboard } from '../../hooks/useDashboard';

export default function OpenBridgeInstallPanel() {
	const { data, refresh } = useDashboard();
	const [copied, setCopied] = useState('');
	const [status, setStatus] = useState('');
	const commands: Record<string, string> = data?.installer?.commands || {};

	const copy = async (label: string, command: string) => {
		await navigator.clipboard.writeText(command);
		setCopied(label);
		window.setTimeout(() => setCopied(''), 1600);
	};

	const verify = async () => {
		await createTask('Verify OpenBridge connection', 'api-smoke');
		await refresh();
		setStatus('Connection check added to Verra’s queue.');
	};

	return <section className="rounded-3xl bg-white p-5">
		<div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="m-0 text-sm font-semibold">Install or refresh OpenBridge</h2><p className="m-0 mt-1 text-xs leading-5 text-neutral-500">Use the Mac app or run the command for your computer. Existing workspace access and identity are reused.</p></div><button onClick={() => void verify()} className="rounded-xl bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-white">Check connection</button></div>

		<a href="/OpenBridge-macOS.zip" download className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 hover:border-neutral-300 hover:bg-white"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm"><HugeiconsIcon icon={ComputerIcon} size={20} strokeWidth={1.7} /></span><div><p className="m-0 text-xs font-semibold">OpenBridge for macOS</p><p className="m-0 mt-1 text-[10px] leading-4 text-neutral-500">Download the app bundle. Opening it runs the standard OpenBridge installer and starts the tunnel.</p></div></div><span className="shrink-0 rounded-lg bg-neutral-950 px-3 py-2 text-[10px] font-semibold text-white">Download</span></a>

		<div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-neutral-200" /><span className="text-[9px] font-semibold uppercase tracking-[.16em] text-neutral-400">Command line</span><span className="h-px flex-1 bg-neutral-200" /></div>
		<div className="space-y-3">{Object.entries(commands).map(([label, command]) => <div key={label}><div className="mb-1 flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.14em] text-neutral-400">{label}</span><button onClick={() => void copy(label, command)} className="text-[10px] font-semibold text-neutral-500 hover:text-neutral-950">{copied === label ? 'Copied' : 'Copy'}</button></div><code className="block overflow-x-auto rounded-2xl bg-neutral-950 p-4 text-xs text-white">{command}</code></div>)}</div>
		{status && <p className="m-0 mt-4 text-xs text-neutral-500">{status}</p>}
	</section>;
}
