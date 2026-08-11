//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import {
	ComputerIcon,
	Image01Icon,
	MouseLeftClick01Icon
} from '@hugeicons/core-free-icons';

const examples = [
	{
		icon: ComputerIcon,
		title: 'Watch a local app',
		copy: 'Let Verra see one approved screen while helping diagnose a layout, setup flow, or runtime issue.'
	},
	{
		icon: MouseLeftClick01Icon,
		title: 'Guide a short interaction',
		copy: 'Grant mouse or keyboard separately for a specific task, then pause or revoke access immediately.'
	},
	{
		icon: Image01Icon,
		title: 'Capture evidence',
		copy: 'Take a current screenshot or frame so an agent can review the actual state instead of guessing.'
	}
];

export default function ComputerAccessExamples() {
	return <section className="border-y border-neutral-200 py-6">
		<div className="grid gap-6 lg:grid-cols-[.72fr_1.28fr]">
			<div><p className="m-0 text-[10px] font-semibold uppercase tracking-[.18em] text-neutral-400">What this is for</p><h2 className="m-0 mt-3 text-2xl font-semibold tracking-[-.035em]">Temporary help with a visible screen.</h2><p className="m-0 mt-3 text-xs leading-5 text-neutral-500">Nothing starts automatically. You create a request, approve the scope, and choose whether Verra may only watch or also use input.</p></div>
			<div className="divide-y divide-neutral-200 border-t border-neutral-200 lg:border-t-0">{examples.map((example) => <article key={example.title} className="flex gap-4 py-4 first:pt-0 last:pb-0"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-neutral-200"><HugeiconsIcon icon={example.icon} size={17} strokeWidth={1.6} /></span><div><h3 className="m-0 text-xs font-semibold">{example.title}</h3><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-500">{example.copy}</p></div></article>)}</div>
		</div>
	</section>;
}
