//B"H
//Boruch Hashem
//Blessed is He

import { Plus, Trash2 } from 'lucide-react';

interface TrainingCollectionEditorProps {
	title: string;
	copy: string;
	items: Array<Record<string, string>>;
	fields: string[];
	onChange: (items: Array<Record<string, string>>) => void;
}

/**
 * Examples and sources are simple evidence, not decorative cards. The Awtsmoos
 * renews each line of guidance, while Awtsmoos.com keeps the collection small,
 * explicit, and editable without burying it in visual noise.
 */
export default function TrainingCollectionEditor(props: TrainingCollectionEditorProps) {
	const add = () => props.onChange([
		...props.items,
		Object.fromEntries(props.fields.map((field) => [field, '']))
	]);
	const update = (index: number, field: string, value: string) => {
		props.onChange(props.items.map((item, current) => current === index ? { ...item, [field]: value } : item));
	};
	const remove = (index: number) => props.onChange(props.items.filter((_, current) => current !== index));

	return (
		<section>
			<div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-4">
				<div><h2 className="m-0 text-sm font-semibold">{props.title}</h2><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-500">{props.copy}</p></div>
				<button onClick={add} className="flex items-center gap-2 px-2 py-2 text-[10px] font-semibold text-neutral-500 hover:text-neutral-950"><Plus className="h-3.5 w-3.5" />Add</button>
			</div>
			<div className="divide-y divide-neutral-200">
				{props.items.map((item, index) => (
					<article key={index} className="grid gap-3 py-4 md:grid-cols-[1fr_auto]">
						<div className="grid gap-3">
							{props.fields.map((field) => <label key={field}><span className="mb-1 block text-[8px] font-semibold uppercase tracking-[.14em] text-neutral-400">{field}</span><textarea value={item[field]} onChange={(event) => update(index, field, event.target.value)} className="min-h-20 w-full resize-y border border-neutral-200 bg-white px-3 py-2.5 text-xs leading-5 outline-none focus:border-neutral-500" placeholder={`Enter ${field}`} /></label>)}
						</div>
						<button aria-label={`Remove ${props.title} item ${index + 1}`} onClick={() => remove(index)} className="h-fit p-2 text-neutral-300 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
					</article>
				))}
				{props.items.length === 0 && <p className="m-0 py-8 text-xs text-neutral-400">Nothing added yet.</p>}
			</div>
		</section>
	);
}
