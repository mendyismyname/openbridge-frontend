//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, ComputerIcon, FolderLibraryIcon, Target01Icon } from '@hugeicons/core-free-icons';

interface OpenBridgeQuickStartProps {
	connected: boolean;
	onInstall: () => void;
	onWorkspaces: () => void;
	onOpenVerra: () => void;
}

const steps = [
	{
		icon: ComputerIcon,
		title: 'Install OpenBridge',
		copy: 'Run the small local bridge on the computer that holds your files.',
		action: 'Install'
	},
	{
		icon: FolderLibraryIcon,
		title: 'Choose one workspace',
		copy: 'Select a folder and decide whether Verra may read, edit, or run inside it.',
		action: 'Choose folder'
	},
	{
		icon: Target01Icon,
		title: 'Work with Verra',
		copy: 'Use your Verrazano agent in ChatGPT Plus to direct work, review progress, and build through Studio.',
		action: 'Open Verra'
	}
];

export default function OpenBridgeQuickStart(props: OpenBridgeQuickStartProps) {
	const actions = [props.onInstall, props.onWorkspaces, props.onOpenVerra];
	return <section className="mb-7 border-y border-neutral-200 bg-white">
		<div className="grid lg:grid-cols-[15rem_1fr]"><div className="border-b border-neutral-200 p-5 lg:border-b-0 lg:border-r"><p className="m-0 text-[10px] font-semibold uppercase tracking-[.18em] text-neutral-400">Quick start</p><h2 className="m-0 mt-3 text-xl font-semibold tracking-[-.035em]">From local folder to agent workspace.</h2><p className="m-0 mt-3 text-[10px] leading-5 text-neutral-500">OpenBridge is private by default: only selected folders and approved capabilities are exposed.</p><div className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-neutral-500"><span className={`h-2 w-2 rounded-full ${props.connected ? 'bg-emerald-500' : 'bg-amber-400'}`} />{props.connected ? 'Bridge connected' : 'Bridge not connected yet'}</div></div>
			<div className="divide-y divide-neutral-100">{steps.map((step, index) => <article key={step.title} className="grid gap-4 p-4 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center"><span className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200"><HugeiconsIcon icon={step.icon} size={17} strokeWidth={1.6} /></span><div><h3 className="m-0 text-xs font-semibold">{step.title}</h3><p className="m-0 mt-1 text-[10px] leading-5 text-neutral-500">{step.copy}</p></div><button onClick={actions[index]} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[10px] font-semibold hover:bg-neutral-100">{step.action}<HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={1.7} /></button></article>)}</div>
		</div>
		<div className="border-t border-neutral-100 px-5 py-3"><p className="m-0 text-[10px] leading-5 text-neutral-500"><strong className="text-neutral-700">Optional browser helper:</strong> keeping ChatGPT available in Chrome makes it easier to hand off browser reviews while you work. Browser control still follows the same consent and scope rules.</p></div>
	</section>;
}
