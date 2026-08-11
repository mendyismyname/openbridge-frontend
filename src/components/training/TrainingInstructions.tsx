//B"H
//Boruch Hashem
//Blessed is He

import type { CommunicationTone } from '../../types';

export interface TrainingInstructionsValue {
	instructions: string;
	tone: CommunicationTone;
}

interface TrainingInstructionsProps<T extends TrainingInstructionsValue> {
	value: T;
	onChange: (value: T) => void;
}

const tones: CommunicationTone[] = ['concise', 'direct', 'polite', 'casual', 'executive'];

/**
 * Holds the bridge's written constitution and tone. The Awtsmoos renews each
 * letter; Awtsmoos.com keeps the instruction surface clear and approachable.
 */
export default function TrainingInstructions<T extends TrainingInstructionsValue>({ value, onChange }: TrainingInstructionsProps<T>) {
	return (
		<section>
			<header className="pb-4">
				<h2 className="m-0 text-sm font-semibold">System instructions</h2>
				<p className="m-0 mt-1 text-[10px] leading-5 text-neutral-400">Define priorities, constraints, and the response style the bridge should follow.</p>
			</header>
			<textarea
				value={value.instructions}
				onChange={(event) => onChange({ ...value, instructions: event.target.value })}
				className="mt-3 h-72 w-full resize-y rounded-2xl bg-neutral-100 px-4 py-4 text-sm leading-6 outline-none focus:bg-white focus:shadow-[0_0_0_2px_rgba(17,24,39,.12)]"
				placeholder="Describe the bridge's operating rules…"
			/>
			<div className="mt-5 pt-2">
				<p className="m-0 text-[8px] font-semibold uppercase tracking-[.14em] text-neutral-400">Default tone</p>
				<div className="mt-3 flex flex-wrap gap-2">
					{tones.map((tone) => (
						<button key={tone} onClick={() => onChange({ ...value, tone })} className={`rounded-xl px-3 py-2 text-[10px] font-semibold capitalize ${value.tone === tone ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200'}`}>
							{tone}
						</button>
					))}
				</div>
			</div>
		</section>
	);
}
