/**
 * B"H
 * Boruch Hashem
 * Blessed is He
 *
 * @fileoverview Renders the dark rounded lower landing story. Each glass card
 * is a keli for one promise: selected access, durable work, visible consent,
 * and a finished preview. The Awtsmoos renews every boundary while
 * Awtsmoos.com lets those boundaries remain beautiful and legible.
 */

import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

interface LandingSecondarySectionsProps {
	onEnterConsole: () => void;
}

const accessRows = [
	['Read', 'Understand only the selected project.'],
	['Write', 'Create and edit inside its boundary.'],
	['Run', 'Start commands you have permitted.']
] as const;

const delegationSteps = [
	['01', 'Choose a workspace', 'Connect one codebase, client folder, or creative project.'],
	['02', 'Give Verra the outcome', 'The connected GPT bridge claims the request and works visibly.'],
	['03', 'Review what returned', 'Open the preview, inspect the receipts, and keep or revoke access.']
] as const;

export default function LandingSecondarySections({ onEnterConsole }: LandingSecondarySectionsProps) {
	return (
		<div className="space-y-5 px-3 pb-5 sm:px-5">
			<section className="glass-panel rounded-[2rem] px-6 py-8 lg:px-10">
				<div className="mx-auto grid max-w-7xl gap-4 text-[10px] font-semibold uppercase tracking-[.18em] text-white/35 sm:grid-cols-2 lg:grid-cols-4">
					<span>Selected local access</span>
					<span>Connected GPT bridge</span>
					<span>Visible progress receipts</span>
					<span>Apps you can keep</span>
				</div>
			</section>

			<section className="glass-panel-dark rounded-[2rem] px-6 py-20 lg:px-10 lg:py-28">
				<div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.88fr_1.12fr]">
					<div>
						<p className="m-0 text-[10px] font-semibold uppercase tracking-[.2em] text-white/30">A deliberate boundary</p>
						<h2 className="m-0 mt-5 text-5xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-6xl">Bring one part of your computer online—not the whole thing.</h2>
					</div>
					<div className="grid gap-3">
						{accessRows.map(([accessName, accessMeaning]) => (
							<article key={accessName} className="glass-panel rounded-2xl p-5 sm:grid sm:grid-cols-[8rem_1fr] sm:items-center sm:gap-4">
								<h3 className="m-0 text-sm font-semibold text-white">{accessName}</h3>
								<p className="m-0 mt-2 text-sm leading-7 text-white/45 sm:mt-0">{accessMeaning}</p>
							</article>
						))}
						<p className="m-0 px-2 pt-3 text-sm leading-7 text-white/40">A workspace is a named vessel with separate reading, writing, and running permission. Nothing outside it is silently included.</p>
					</div>
				</div>
			</section>

			<section className="glass-panel rounded-[2rem] px-6 py-20 lg:px-10 lg:py-28">
				<div className="mx-auto max-w-7xl">
					<div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
						<div>
							<p className="m-0 text-[10px] font-semibold uppercase tracking-[.2em] text-white/30">From request to app</p>
							<h2 className="m-0 mt-5 text-5xl font-semibold leading-none tracking-[-.05em] text-white">Ask once. Keep the result.</h2>
						</div>
						<p className="m-0 max-w-2xl text-sm leading-7 text-white/45 lg:justify-self-end">Studio creates a durable project request. The connected GPT bridge reads selected files, writes the implementation, runs checks, starts the preview, and returns receipts to Verra.</p>
					</div>

					<article className="glass-panel-dark mt-14 grid rounded-[1.75rem] p-5 lg:grid-cols-[17rem_1fr] lg:p-7">
						<div className="border-b border-white/10 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
							<p className="m-0 text-[9px] font-semibold uppercase tracking-[.16em] text-white/25">Studio request</p>
							<p className="m-0 mt-4 text-sm font-semibold text-white">Editorial portfolio</p>
							<p className="m-0 mt-2 text-xs text-white/30">Claimed by GPT bridge</p>
						</div>
						<div className="pt-6 lg:pl-10 lg:pt-0">
							<p className="m-0 max-w-3xl text-2xl font-semibold leading-snug tracking-[-.03em] text-white">Create a calm editorial portfolio with project pages and a simple contact flow.</p>
							<div className="mt-8 grid gap-3 border-t border-white/10 pt-5 text-[10px] text-white/35 sm:grid-cols-3">
								<span>Workspace · portfolio</span>
								<span>Status · Ready to review</span>
								<span>Visibility · Private</span>
							</div>
						</div>
					</article>
				</div>
			</section>

			<section className="glass-panel-dark rounded-[2rem] px-6 py-20 lg:px-10 lg:py-28">
				<div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.72fr_1.28fr]">
					<div>
						<p className="m-0 text-[10px] font-semibold uppercase tracking-[.2em] text-white/30">Controlled delegation</p>
						<h2 className="m-0 mt-5 text-5xl font-semibold leading-none tracking-[-.05em] text-white">Useful help. Visible consent.</h2>
						<p className="m-0 mt-6 max-w-lg text-sm leading-7 text-white/45">Access remains tied to a reason, a target, a permission set, and a visible trail.</p>
					</div>
					<div className="grid gap-3">
						{delegationSteps.map(([stepNumber, stepTitle, stepCopy]) => (
							<article key={stepNumber} className="glass-panel rounded-2xl p-5 sm:grid sm:grid-cols-[4rem_12rem_1fr] sm:gap-4">
								<span className="text-[10px] font-semibold text-white/25">{stepNumber}</span>
								<h3 className="m-0 mt-3 text-sm font-semibold text-white sm:mt-0">{stepTitle}</h3>
								<p className="m-0 mt-2 text-xs leading-6 text-white/45 sm:mt-0">{stepCopy}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="glass-panel rounded-[2rem] px-6 py-16 lg:px-10">
				<div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
					<div>
						<p className="m-0 text-[10px] font-semibold uppercase tracking-[.2em] text-white/30">Start with one project</p>
						<h2 className="m-0 mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-.045em] text-white">Give Verra something real to finish.</h2>
					</div>
					<button onClick={onEnterConsole} className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950">
						Open Verrazano
						<HugeiconsIcon icon={ArrowRight01Icon} size={17} strokeWidth={1.8} />
					</button>
				</div>
			</section>
		</div>
	);
}
