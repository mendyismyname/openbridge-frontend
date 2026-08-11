import { useEffect, useState } from 'react';

type Section = 'profile' | 'settings';

interface SettingsPanelProps {
	profile: Record<string, unknown>;
	settings: Record<string, unknown>;
	onSave: (section: Section, value: Record<string, unknown>) => Promise<void>;
}

export default function SettingsPanel({ profile, settings, onSave }: SettingsPanelProps) {
	const [section, setSection] = useState<Section>('profile');
	const [text, setText] = useState('');
	const [status, setStatus] = useState('');
	const value = section === 'profile' ? profile : settings;

	useEffect(() => setText(JSON.stringify(value, null, 2)), [section, profile, settings]);

	const save = async () => {
		try {
			await onSave(section, JSON.parse(text));
			setStatus(`${section} saved.`);
		} catch (error) {
			setStatus(error instanceof Error ? error.message : 'Unable to save.');
		}
	};

	return <section className="rounded-2xl border border-neutral-200 bg-white p-4">
		<div className="flex gap-2">{(['profile', 'settings'] as Section[]).map((name) => <button key={name} onClick={() => setSection(name)} className={`rounded-lg px-3 py-2 text-xs font-semibold ${section === name ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600'}`}>{name}</button>)}</div>
		<textarea value={text} onChange={(event) => setText(event.target.value)} className="mt-3 h-64 w-full rounded-xl border border-neutral-200 p-3 font-mono text-xs" />
		<div className="mt-2 flex items-center justify-between gap-3"><span className="text-xs text-neutral-500">{status}</span><button onClick={save} className="rounded-xl bg-neutral-900 px-4 py-2 text-xs font-semibold text-white">Save changes</button></div>
	</section>;
}
