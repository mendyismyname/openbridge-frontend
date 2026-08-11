//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { AiChat02Icon } from '@hugeicons/core-free-icons';

interface VerraToggleProps {
	connected: boolean;
	onClick: () => void;
}

export default function VerraToggle({ connected, onClick }: VerraToggleProps) {
	return <button aria-label="Open Verra" onClick={onClick} className="group fixed bottom-5 right-5 z-30 hidden cursor-pointer items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-3 py-2.5 shadow-[0_12px_35px_rgba(0,0,0,.14)] transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,.18)] active:translate-y-0 active:scale-[.98] md:flex">
		<span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-white transition duration-150 group-hover:scale-105"><HugeiconsIcon icon={AiChat02Icon} size={18} strokeWidth={1.65} /><span className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white ${connected ? 'bg-emerald-500' : 'bg-amber-400'}`} /></span>
		<span className="pr-1 text-left"><strong className="block text-[11px] font-semibold text-neutral-950">Verra</strong><span className="block text-[9px] text-neutral-400">Open thread</span></span>
	</button>;
}
