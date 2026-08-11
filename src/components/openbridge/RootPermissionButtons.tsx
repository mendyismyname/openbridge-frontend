//B"H

import type { RootPermissions } from '../../api/workspaceClient';

interface RootPermissionButtonsProps {
	permissions: RootPermissions;
	onChange: (permissions: RootPermissions) => void;
}

const descriptions: Record<keyof RootPermissions, string> = {
	read: 'Browse and open files',
	write: 'Edit and create files',
	run: 'Run approved commands'
};

export default function RootPermissionButtons({ permissions, onChange }: RootPermissionButtonsProps) {
	return <div className="grid gap-2 sm:grid-cols-3">
		{(['read', 'write', 'run'] as const).map((capability) => {
			const selected = permissions[capability];
			return <button key={capability} aria-pressed={selected} onClick={() => onChange({ ...permissions, [capability]: !selected })} className={`rounded-xl border px-3 py-2.5 text-left transition ${selected ? 'border-neutral-400 bg-neutral-50 text-neutral-900 ring-1 ring-neutral-200' : 'border-neutral-200 bg-white text-neutral-500 hover:border-neutral-300'}`}>
				<span className="flex items-center gap-2 text-[10px] font-semibold capitalize"><span className={`h-2 w-2 rounded-full border ${selected ? 'border-neutral-700 bg-neutral-700' : 'border-neutral-300 bg-white'}`} />{capability}</span>
				<span className="mt-1 block text-[9px] text-neutral-400">{descriptions[capability]}</span>
			</button>;
		})}
	</div>;
}
