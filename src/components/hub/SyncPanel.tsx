import { useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { exportMirrorBundle, importMirrorBundle } from '../../api/dashboardClient';

export default function SyncPanel({ refresh }: { refresh: () => Promise<unknown> }) {
	const [text, setText] = useState('');
	const [status, setStatus] = useState('Ready for a mirror bundle.');

	const importBundle = async () => {
		try {
			await importMirrorBundle(JSON.parse(text));
			setStatus('Bundle imported into the mirror thread.');
			setText('');
			await refresh();
		} catch (error) {
			setStatus(error instanceof Error ? error.message : 'Import failed.');
		}
	};

	const exportBundle = async () => {
		const response = await exportMirrorBundle();
		const content = JSON.stringify(response.bundle, null, 2);
		const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
		const anchor = document.createElement('a');
		anchor.href = url;
		anchor.download = `openbridge-mirror-${new Date().toISOString()}.json`;
		anchor.click();
		URL.revokeObjectURL(url);
		setStatus('Mirror bundle exported.');
	};

	return <div className="space-y-4">
		<section className="rounded-2xl border border-neutral-200 p-4">
			<h3 className="m-0 text-sm font-bold">Export recovery bundle</h3>
			<p className="mt-1 text-xs text-neutral-500">Download the full chronological thread for another agent session.</p>
			<button onClick={exportBundle} className="mt-2 flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"><Download className="h-4 w-4" />Export JSON</button>
		</section>
		<section className="rounded-2xl border border-neutral-200 p-4">
			<h3 className="m-0 text-sm font-bold">Import agent handoff</h3>
			<textarea value={text} onChange={(event) => setText(event.target.value)} className="mt-3 h-56 w-full rounded-xl border border-neutral-200 p-3 font-mono text-xs" placeholder='{"provider":"chatgpt-session","items":[...]}' />
			<button onClick={importBundle} className="mt-2 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white"><Upload className="h-4 w-4" />Import bundle</button>
		</section>
		<p className="text-xs text-neutral-500">{status}</p>
	</div>;
}
