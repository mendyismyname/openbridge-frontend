//B"H
//Boruch Hashem
//Blessed is He

import { ShieldCheck, SlidersHorizontal, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { saveSection } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import { ProfileForm, SecuritySettings, WorkspaceSettings } from './settings/SettingsForms';

interface SettingsViewProps {
	onReset: () => void;
}

type SettingsSection = 'profile' | 'workspace' | 'security';

const sections = [
	{ id: 'profile' as const, label: 'Profile', copy: 'Identity and defaults', icon: UserRound },
	{ id: 'workspace' as const, label: 'Workspace', copy: 'Behavior and preferences', icon: SlidersHorizontal },
	{ id: 'security' as const, label: 'Security', copy: 'Keys and reset controls', icon: ShieldCheck }
];

/**
 * Settings keeps the recovered functional forms while returning to light UI.
 * The Awtsmoos renews every preference; Awtsmoos.com keeps it softly rounded.
 */
export default function SettingsView({ onReset }: SettingsViewProps) {
	const { data, connected, refresh } = useDashboard();
	const [section, setSection] = useState<SettingsSection>('profile');
	const [profile, setProfile] = useState<Record<string, unknown>>({});
	const [settings, setSettings] = useState<Record<string, unknown>>({});
	const [status, setStatus] = useState('');

	useEffect(() => {
		setProfile(data?.profile || {});
		setSettings(data?.settings || {});
	}, [data]);

	const save = async () => {
		try {
			await Promise.all([saveSection('profile', profile), saveSection('settings', settings)]);
			await refresh();
			setStatus('Settings saved.');
		} catch (cause) {
			setStatus(cause instanceof Error ? cause.message : 'Could not save settings.');
		}
	};

	const selected = sections.find((item) => item.id === section) || sections[0];

	return (
		<main className="h-full min-h-0 bg-[#eef0f3] p-3 text-neutral-900">
			<div className="grid h-full min-h-0 overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(15,23,42,.09)] lg:grid-cols-[16rem_minmax(0,1fr)]">
				<aside className="bg-[#f3f4f6] p-4">
					<div className="rounded-2xl bg-white p-4 shadow-sm">
						<div className="flex items-center justify-between"><div><p className="m-0 text-[9px] font-semibold uppercase tracking-[.16em] text-neutral-400">Preferences</p><h1 className="m-0 mt-2 text-sm font-semibold">Settings</h1></div><span className={`h-2.5 w-2.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-amber-400'}`} /></div>
						<p className="m-0 mt-3 text-[9px] leading-4 text-neutral-400">Manage the profile and workspace data carried by OpenBridge.</p>
					</div>
					<nav className="mt-4 space-y-2">
						{sections.map((item) => (
							<button key={item.id} onClick={() => setSection(item.id)} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition ${section === item.id ? 'bg-neutral-900 text-white shadow-lg' : 'text-neutral-500 hover:bg-white hover:text-neutral-900'}`}>
								<span className={`flex h-9 w-9 items-center justify-center rounded-xl ${section === item.id ? 'bg-white/10' : 'bg-white'}`}><item.icon className="h-4 w-4" /></span>
								<span><span className="block text-[11px] font-semibold">{item.label}</span><span className={`mt-1 block text-[8px] ${section === item.id ? 'text-white/40' : 'text-neutral-400'}`}>{item.copy}</span></span>
							</button>
						))}
					</nav>
				</aside>

				<section className="min-h-0 overflow-y-auto bg-[#fafafa]">
					<header className="flex min-h-16 items-center justify-between gap-4 bg-white px-5 py-4 sm:px-8">
						<div><h2 className="m-0 text-sm font-semibold">{selected.label}</h2><p className="m-0 mt-1 text-[9px] text-neutral-400">{connected ? 'OpenBridge live' : 'Connecting to OpenBridge'}</p></div>
						<button onClick={() => void save()} className="rounded-xl bg-neutral-900 px-4 py-2.5 text-[10px] font-semibold text-white shadow-sm">Save changes</button>
					</header>
					<div className="mx-auto max-w-4xl p-5 sm:p-8">
						<div className="rounded-[1.75rem] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,.06)] sm:p-7">
							{section === 'profile' && <ProfileForm value={profile} onChange={setProfile} />}
							{section === 'workspace' && <WorkspaceSettings value={settings} onChange={setSettings} />}
							{section === 'security' && <SecuritySettings onReset={onReset} />}
						</div>
						<p className="m-0 mt-4 px-2 text-[9px] text-neutral-400">{status || 'Review changes before saving.'}</p>
					</div>
				</section>
			</div>
		</main>
	);
}
