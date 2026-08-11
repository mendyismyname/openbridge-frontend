import { useState } from 'react';
import { Activity, BookOpen, Download, MessageSquare, Monitor, RefreshCw, Settings, Wrench } from 'lucide-react';
import { saveSection } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import DevicesPanel from './hub/DevicesPanel';
import OverviewPanel from './hub/OverviewPanel';
import ReportsPanel from './hub/ReportsPanel';
import SettingsPanel from './hub/SettingsPanel';
import SyncPanel from './hub/SyncPanel';
import ThreadComposer from './hub/ThreadComposer';
import ThreadTimeline from './hub/ThreadTimeline';
import ToolsPanel from './hub/ToolsPanel';

const tabs = [
	['overview', Activity],
	['thread', MessageSquare],
	['devices', Monitor],
	['tools', Wrench],
	['reports', BookOpen],
	['sync', Download],
	['settings', Settings]
] as const;

export default function OpenBridgeHub() {
	const { data, connected, refresh } = useDashboard();
	const [tab, setTab] = useState<(typeof tabs)[number][0]>('thread');

	return <section className="flex h-full min-h-0 w-full flex-col bg-[#f8f8fa]">
		<header className="border-b border-neutral-200 bg-white px-4 py-3">
			<div className="flex items-start justify-between gap-3">
				<div><p className="m-0 text-xs font-black uppercase tracking-[.18em]">OpenBridge</p><p className="m-0 mt-1 text-[10px] text-neutral-500">Mirror thread and tunnel tools</p></div>
				<div className="flex items-center gap-2"><button onClick={() => void refresh()} className="rounded-lg border p-2"><RefreshCw className="h-3.5 w-3.5" /></button><span className={`rounded-full px-2 py-1 text-[9px] font-bold ${connected ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{connected ? 'LIVE' : 'POLLING'}</span></div>
			</div>
		</header>
		<nav className="flex overflow-x-auto border-b border-neutral-200 bg-white">
			{tabs.map(([name, Icon]) => <button key={name} onClick={() => setTab(name)} className={`min-w-[72px] flex-1 px-2 py-3 text-[9px] font-semibold uppercase ${tab === name ? 'bg-neutral-900 text-white' : 'text-neutral-500'}`}><Icon className="mx-auto mb-1 h-4 w-4" />{name}</button>)}
		</nav>
		<div className="min-h-0 flex-1 overflow-auto p-4">
			{!data && <p className="text-sm text-neutral-500">Connecting to OpenBridge…</p>}
			{data && tab === 'overview' && <OverviewPanel data={data} />}
			{data && tab === 'thread' && <div className="space-y-3"><ThreadTimeline entries={data.thread} tasks={data.tasks} refresh={refresh} /><ThreadComposer refresh={refresh} /></div>}
			{data && tab === 'devices' && <DevicesPanel devices={data.devices} refresh={refresh} />}
			{data && tab === 'tools' && <ToolsPanel refresh={refresh} />}
			{data && tab === 'reports' && <ReportsPanel reports={data.reports} />}
			{data && tab === 'sync' && <SyncPanel refresh={refresh} />}
			{data && tab === 'settings' && <SettingsPanel profile={data.profile} settings={data.settings} onSave={async (section, value) => { await saveSection(section, value); await refresh(); }} />}
		</div>
	</section>;
}
