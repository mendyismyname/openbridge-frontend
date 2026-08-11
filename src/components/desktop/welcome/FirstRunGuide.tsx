//B"H

import { Check, ChevronDown, X } from 'lucide-react';
import { useState } from 'react';

interface FirstRunGuideProps {
	openedWelcome: boolean;
	movedFile: boolean;
	removedFile: boolean;
	connectedWorkspace: boolean;
	createdApp: boolean;
	onOpenWelcome: () => void;
	onOpenBridge: () => void;
	onOpenStudio: () => void;
	onDismiss: () => void;
}

export default function FirstRunGuide(props: FirstRunGuideProps) {
	const [expanded, setExpanded] = useState(true);
	const steps = [
		{ label: 'Open Start Here', done: props.openedWelcome, action: props.onOpenWelcome },
		{ label: 'Drag a welcome file', done: props.movedFile },
		{ label: 'Remove one with right-click', done: props.removedFile },
		{ label: 'Connect a workspace', done: props.connectedWorkspace, action: props.onOpenBridge },
		{ label: 'Create an app in Studio', done: props.createdApp, action: props.onOpenStudio }
	];
	const complete = steps.filter((step) => step.done).length;

	return <aside className="absolute bottom-5 left-1/2 z-20 w-[min(92vw,22rem)] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/25 bg-white/95 text-neutral-900 shadow-2xl backdrop-blur-xl sm:left-auto sm:right-5 sm:translate-x-0">
		<header className="flex items-center gap-3 px-4 py-3"><span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-neutral-200 text-[9px] font-semibold">{complete}/5</span><button onClick={() => setExpanded((value) => !value)} className="flex min-w-0 flex-1 items-center justify-between text-left"><span><strong className="block text-xs">Getting started</strong><span className="block text-[9px] text-neutral-400">Learn the desktop safely</span></span><ChevronDown className={`h-4 w-4 text-neutral-400 transition ${expanded ? 'rotate-180' : ''}`} /></button><button aria-label="Dismiss guide" onClick={props.onDismiss} className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100"><X className="h-3.5 w-3.5" /></button></header>
		{expanded && <div className="border-t border-neutral-100 px-3 py-2">{steps.map((step) => <button key={step.label} disabled={!step.action} onClick={step.action} className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-neutral-50 disabled:cursor-default"><span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${step.done ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300'}`}>{step.done && <Check className="h-2.5 w-2.5" />}</span><span className={`text-[10px] font-medium ${step.done ? 'text-neutral-400 line-through' : 'text-neutral-700'}`}>{step.label}</span></button>)}</div>}
	</aside>;
}
