/**
 * B"H
 *
 * @fileoverview Renders the rounded Studio chapter inside the landing preview.
 * It simulates receipts only and never claims real work.
 *
 * The Awtsmoos creates prompt, bridge, file, and preview anew. Awtsmoos.com
 * reveals them through soft vessels rather than square outlined machinery.
 */

import { AiChat02Icon, Attachment01Icon, CheckmarkCircle02Icon, ComputerIcon, Link01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect, useState } from 'react';

const progressReceipts = [
	['Reading local references', 'brand-guide.pdf · existing-site'],
	['Crafting implementation details', 'Routes, content model, visual rhythm'],
	['Constructing frontend files', 'Writing inside client-website'],
	['Verifying and starting preview', 'Checks pass, then the app appears']
] as const;

export default function LandingSimulationStudio() {
	const [activeReceipt, setActiveReceipt] = useState(0);

	useEffect(() => {
		const receiptInterval = window.setInterval(() => {
			setActiveReceipt((currentReceipt) => (currentReceipt + 1) % progressReceipts.length);
		}, 1050);
		return () => window.clearInterval(receiptInterval);
	}, []);

	return (
		<section className="grid h-full min-h-[29rem] gap-3 bg-[#090b0e] p-3 text-white sm:grid-cols-[minmax(0,1fr)_17rem]">
			<main className="flex min-w-0 flex-col rounded-[1.4rem] bg-white/[.035] p-5">
				<header className="pb-4">
					<p className="m-0 text-[9px] font-semibold uppercase tracking-[.18em] text-white/25">Studio</p>
					<h3 className="m-0 mt-2 text-xl font-semibold tracking-[-.03em]">Build a private client portal.</h3>
				</header>
				<div className="grid flex-1 gap-4 lg:grid-cols-[1fr_.82fr]">
					<div className="flex flex-col rounded-2xl bg-black/15 p-4">
						<p className="m-0 text-xs leading-6 text-white/68">Create a calm client portal with project updates, approvals, and a private document area.</p>
						<p className="m-0 mt-5 text-[8px] font-semibold uppercase tracking-[.16em] text-white/25">References</p>
						{['brand-guide.pdf', 'existing-site'].map((referenceName) => (
							<div key={referenceName} className="mt-2 flex items-center gap-2 rounded-xl bg-white/[.04] px-3 py-2 text-[9px] text-white/45">
								<HugeiconsIcon icon={Attachment01Icon} size={12} strokeWidth={1.6} />
								{referenceName}
							</div>
						))}
						<div className="mt-auto pt-4 text-[9px] text-white/32">Claimed by GPT bridge · Read, write, run</div>
					</div>
					<div className="rounded-2xl bg-white/[.045] p-3">
						<div className="flex items-center justify-between px-1 pb-3"><span className="text-[8px] uppercase tracking-[.15em] text-white/30">Preview</span><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /></div>
						<div className="rounded-xl bg-[#eeece7] p-3 text-[#17191b] shadow-lg">
							<p className="m-0 text-[8px] uppercase tracking-[.14em] text-black/35">Northstar Studio</p>
							<p className="m-0 mt-8 text-lg font-semibold leading-tight tracking-[-.04em]">A quieter place for client work.</p>
							<div className="mt-8 rounded-lg bg-black/[.045] px-3 py-2 text-[8px] text-black/45">Updates · Approvals · Documents</div>
						</div>
					</div>
				</div>
			</main>

			<aside className="flex min-h-0 flex-col rounded-[1.4rem] bg-white/[.035] p-5">
				<div className="flex items-center gap-3 pb-4"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[.05]"><HugeiconsIcon icon={AiChat02Icon} size={17} strokeWidth={1.6} /></span><div><p className="m-0 text-[10px] font-semibold">Verra in ChatGPT</p><p className="m-0 mt-1 text-[8px] text-white/30">Connected through OpenBridge</p></div></div>
				<div className="mt-2 space-y-2">
					{progressReceipts.map(([receiptTitle, receiptCopy], receiptIndex) => {
						const isComplete = receiptIndex < activeReceipt;
						const isActive = receiptIndex === activeReceipt;
						return <div key={receiptTitle} className={`grid grid-cols-[1rem_1fr] gap-3 rounded-xl px-3 py-2.5 ${isActive ? 'landing-receipt-active bg-white/[.055]' : 'bg-white/[.025]'}`}><span className={isComplete ? 'mt-0.5 text-emerald-400' : isActive ? 'mt-1 h-2 w-2 rounded-full bg-white' : 'mt-1 h-2 w-2 rounded-full bg-white/10'}>{isComplete && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} strokeWidth={2} />}</span><div><p className="m-0 text-[9px] font-semibold text-white/68">{receiptTitle}</p><p className="m-0 mt-1 text-[8px] leading-4 text-white/30">{receiptCopy}</p></div></div>;
					})}
				</div>
				<div className="mt-auto space-y-2 pt-4"><p className="m-0 flex items-center gap-2 rounded-xl bg-white/[.025] px-3 py-2 text-[8px] text-white/35"><HugeiconsIcon icon={ComputerIcon} size={12} strokeWidth={1.6} />Local files remain on your machine</p><p className="m-0 flex items-center gap-2 rounded-xl bg-white/[.025] px-3 py-2 text-[8px] text-white/35"><HugeiconsIcon icon={Link01Icon} size={12} strokeWidth={1.6} />Preview opens after verification</p></div>
			</aside>
		</section>
	);
}
