//B"H

import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface DesktopWindowProps {
	title: string;
	onClose: () => void;
	children: ReactNode;
}

export default function DesktopWindow({ title, onClose, children }: DesktopWindowProps) {
	return <div className="absolute inset-3 flex min-h-0 flex-col overflow-hidden rounded-[1.35rem] border border-white/25 bg-[#f7f7f8] text-neutral-900 shadow-2xl sm:inset-5">
		<header className="flex h-11 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4"><span className="text-xs font-semibold">{title}</span><button aria-label={`Close ${title}`} onClick={onClose} className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900"><X className="h-4 w-4" /></button></header>
		<div className="min-h-0 flex-1">{children}</div>
	</div>;
}
