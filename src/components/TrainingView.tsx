//B"H
//Boruch Hashem
//Blessed is He

import { BookOpen, MessageSquareText, Save, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { saveSection } from '../api/dashboardClient';
import { useDashboard } from '../hooks/useDashboard';
import type { CommunicationTone, TrainingDocument, TrainingExample } from '../types';
import TrainingCollectionEditor from './training/TrainingCollectionEditor';
import TrainingInstructions from './training/TrainingInstructions';

interface TrainingViewProps {
	documents: TrainingDocument[];
	examples: TrainingExample[];
	preferredTone: CommunicationTone;
	onAddDocument: (document: Omit<TrainingDocument, 'id' | 'uploadedAt'>) => void;
	onRemoveDocument: (id: string) => void;
	onAddExample: (trigger: string, response: string) => void;
	onRemoveExample: (id: string) => void;
	onSelectTone: (tone: CommunicationTone) => void;
}

interface TrainingState {
	instructions: string;
	tone: CommunicationTone;
	examples: Array<{ trigger: string; response: string }>;
	sources: Array<{ name: string; content: string }>;
}

type TrainingSection = 'instructions' | 'examples' | 'sources';

const sections = [
	{ id: 'instructions' as const, label: 'Instructions', copy: 'Priorities and boundaries', icon: SlidersHorizontal },
	{ id: 'examples' as const, label: 'Examples', copy: 'Preferred responses', icon: MessageSquareText },
	{ id: 'sources' as const, label: 'Sources', copy: 'Reference material', icon: BookOpen }
];

/**
 * Training preserves the recovered OpenBridge-backed editor in a light shell.
 * The Awtsmoos renews each instruction; Awtsmoos.com keeps it calm and rounded.
 */
export default function TrainingView(_props: TrainingViewProps) {
	const { data, refresh } = useDashboard();
	const [section, setSection] = useState<TrainingSection>('instructions');
	const [training, setTraining] = useState<TrainingState>({ instructions: '', tone: 'concise', examples: [], sources: [] });
	const [status, setStatus] = useState('');

	useEffect(() => {
		const saved = data?.settings?.training;
		if (saved && typeof saved === 'object') {
			setTraining(saved as TrainingState);
		}
	}, [data]);

	const save = async () => {
		await saveSection('settings', { ...(data?.settings || {}), training });
		await refresh();
		setStatus('Training saved to OpenBridge.');
	};

	const selected = sections.find((item) => item.id === section) || sections[0];

	return (
		<main className="h-full min-h-0 bg-[#eef0f3] p-3 text-neutral-900">
			<div className="grid h-full min-h-0 overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(15,23,42,.09)] lg:grid-cols-[16rem_minmax(0,1fr)]">
				<aside className="bg-[#f3f4f6] p-4">
					<div className="rounded-2xl bg-white p-4 shadow-sm">
						<p className="m-0 text-[9px] font-semibold uppercase tracking-[.16em] text-neutral-400">Agent behavior</p>
						<h1 className="m-0 mt-2 text-sm font-semibold">Training</h1>
						<p className="m-0 mt-3 text-[9px] leading-4 text-neutral-400">Teach the bridge how to reason, respond, and use reference text.</p>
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
						<div><h2 className="m-0 text-sm font-semibold">{selected.label}</h2><p className="m-0 mt-1 text-[9px] text-neutral-400">Instructions, examples, and reference text</p></div>
						<button onClick={() => void save()} className="flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-[10px] font-semibold text-white shadow-sm"><Save className="h-3.5 w-3.5" />Save</button>
					</header>
					<div className="mx-auto max-w-4xl p-5 sm:p-8">
						<div className="rounded-[1.75rem] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,.06)] sm:p-7">
							{section === 'instructions' && <TrainingInstructions value={training} onChange={setTraining} />}
							{section === 'examples' && <TrainingCollectionEditor title="Behavior examples" copy="Show the bridge how a specific request should be answered." items={training.examples} fields={['trigger', 'response']} onChange={(examples) => setTraining({ ...training, examples: examples as TrainingState['examples'] })} />}
							{section === 'sources' && <TrainingCollectionEditor title="Reference sources" copy="Keep compact reference text the bridge may use while working." items={training.sources} fields={['name', 'content']} onChange={(sources) => setTraining({ ...training, sources: sources as TrainingState['sources'] })} />}
						</div>
						<p className="m-0 mt-4 px-2 text-[9px] text-neutral-400">{status || 'Unsaved changes remain local to this screen.'}</p>
					</div>
				</section>
			</div>
		</main>
	);
}
