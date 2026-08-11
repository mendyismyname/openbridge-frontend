//B"H

interface BrandMarkProps {
	compact?: boolean;
}

export default function BrandMark({ compact = false }: BrandMarkProps) {
	return <div className="flex items-center gap-3">
		<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-sm font-semibold tracking-tight text-white">V</div>
		{!compact && <div>
			<span className="block text-sm font-semibold leading-none text-neutral-950">Verrazano</span>
			<span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.18em] text-neutral-400">AI workspace</span>
		</div>}
	</div>;
}
