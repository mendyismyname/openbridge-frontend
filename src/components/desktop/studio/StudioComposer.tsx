/**
 * B"H
 *
 * @fileoverview Renders Studio's rounded minimal build composer, references,
 * options, and submit action. It does not create app records or execute work.
 *
 * The prompt is an ohr entering a prepared keli. The Awtsmoos—Atzmus in
 * Kabbalah, beyond request and result—creates each keystroke anew, while
 * Awtsmoos.com keeps the visible vessel calm, bounded, and ready for action.
 */

import { HugeiconsIcon } from '@hugeicons/react';
import {
	ArrowRight01Icon,
	Attachment01Icon,
	Settings01Icon
} from '@hugeicons/core-free-icons';
import { X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { StudioReference } from '../../../api/studioAppsClient';

interface StudioComposerProps {
	name: string;
	framework: string;
	authMode: string;
	dataMode: string;
	prompt: string;
	references: StudioReference[];
	workspaceReady: boolean;
	submitting: boolean;
	onNameChange: (value: string) => void;
	onFrameworkChange: (value: string) => void;
	onAuthModeChange: (value: string) => void;
	onDataModeChange: (value: string) => void;
	onPromptChange: (value: string) => void;
	onOpenReferences: () => void;
	onRemoveReference: (path: string) => void;
	onSubmit: () => void;
}

const fieldClass = 'w-full rounded-xl border border-white/10 bg-white/[.035] px-3 py-2.5 text-[10px] text-white/75 outline-none focus:border-white/30';

/** Presents the complete rounded Studio input without owning its side effects. */
export default function StudioComposer(props: StudioComposerProps) {
	const [advancedOpen, setAdvancedOpen] = useState(false);
	const disabled = !props.workspaceReady
		|| !props.prompt.trim()
		|| !props.name.trim()
		|| props.submitting;

	return (
		<section className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b0d10] shadow-[0_24px_70px_rgba(0,0,0,.2)]">
			<div className="min-h-[18rem] p-5 sm:p-7">
				<p className="m-0 text-[8px] font-semibold uppercase tracking-[.16em] text-white/25">Build request</p>
				<textarea
					value={props.prompt}
					onChange={(event) => props.onPromptChange(event.target.value)}
					placeholder="Describe the app you want Verra to build…"
					className="mt-5 h-48 w-full resize-none rounded-2xl border border-white/10 bg-white/[.025] px-4 py-4 text-lg leading-8 text-white/85 outline-none placeholder:text-white/20 focus:border-white/25"
				/>
				{props.references.length > 0 && (
					<div className="mt-4 flex flex-wrap gap-2">
						{props.references.map((reference) => (
							<span key={reference.path} className="flex max-w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-2.5 py-1.5 text-[8px] text-white/45">
								<span className="truncate">{reference.name}</span>
								<button aria-label={`Remove ${reference.name}`} onClick={() => props.onRemoveReference(reference.path)} className="rounded-md p-0.5 text-white/25 hover:bg-white/[.06] hover:text-white">
									<X className="h-3 w-3" />
								</button>
							</span>
						))}
					</div>
				)}
			</div>

			<div className="border-t border-white/10 px-4 py-3">
				<div className="flex flex-wrap items-center gap-2">
					<ToolButton onClick={props.onOpenReferences} disabled={!props.workspaceReady} icon={Attachment01Icon} label="Reference" />
					<ToolButton onClick={() => setAdvancedOpen((currentValue) => !currentValue)} icon={Settings01Icon} label="Options" />
					<div className="min-w-0 flex-1" />
					<button onClick={props.onSubmit} disabled={disabled} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[10px] font-semibold text-neutral-950 transition hover:bg-white/90 disabled:opacity-20">
						{props.submitting ? 'Queuing…' : 'Build app'}
						<HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={1.8} />
					</button>
				</div>
				{advancedOpen && <AdvancedFields {...props} />}
				{!props.workspaceReady && (
					<p className="m-0 mt-3 text-[9px] leading-4 text-amber-300/70">Choose a workspace with Read, Write, and Run access before building.</p>
				)}
			</div>
		</section>
	);
}

function AdvancedFields(props: StudioComposerProps) {
	return (
		<div className="mt-4 grid gap-4 rounded-2xl border border-white/10 bg-white/[.02] p-4 md:grid-cols-2">
			<Field label="Project folder"><input value={props.name} onChange={(event) => props.onNameChange(slugify(event.target.value))} className={fieldClass} /></Field>
			<Field label="Framework"><select value={props.framework} onChange={(event) => props.onFrameworkChange(event.target.value)} className={fieldClass}><option>Vite + React</option><option>Static HTML</option><option>Next.js</option></select></Field>
			<Field label="User accounts"><select value={props.authMode} onChange={(event) => props.onAuthModeChange(event.target.value)} className={fieldClass}><option value="none">No sign-in</option><option value="verrazano">Verrazano accounts</option></select></Field>
			<Field label="App data"><select value={props.dataMode} onChange={(event) => props.onDataModeChange(event.target.value)} className={fieldClass}><option value="json">Managed JSON collections</option><option value="none">No stored data</option></select></Field>
		</div>
	);
}

function ToolButton({ onClick, disabled, icon, label }: { onClick: () => void; disabled?: boolean; icon: Parameters<typeof HugeiconsIcon>[0]['icon']; label: string }) {
	return (
		<button onClick={onClick} disabled={disabled} className="flex items-center gap-2 rounded-xl px-3 py-2 text-[9px] font-semibold text-white/40 hover:bg-white/[.05] hover:text-white disabled:opacity-20">
			<HugeiconsIcon icon={icon} size={13} strokeWidth={1.65} />{label}
		</button>
	);
}

function Field({ label, children }: { label: string; children: ReactNode }) {
	return <label><span className="mb-2 block text-[8px] font-semibold uppercase tracking-[.14em] text-white/25">{label}</span>{children}</label>;
}

function slugify(value: string) {
	return value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}
