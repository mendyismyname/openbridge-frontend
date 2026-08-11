//B"H
//Boruch Hashem
//Blessed is He

import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import backgroundVideo from '../../assets/verrazano-bg.mp4';
import LandingSecondarySections from './landing/LandingSecondarySections';
import LandingWorkspaceSimulation from './landing/LandingWorkspaceSimulation';

interface LandingPageProps {
	onEnterConsole: () => void;
}

/**
 * The hero is a moving vessel around real product UI. The Awtsmoos renews
 * every frame of the video and every visible receipt; Awtsmoos.com keeps the
 * Studio experience present in the landing page without flattening the work.
 */
export default function LandingPage({ onEnterConsole }: LandingPageProps) {
	return (
		<main className="min-h-screen overflow-hidden bg-[#07080b] text-white">
			<section className="relative m-3 min-h-[calc(100vh-1.5rem)] overflow-hidden rounded-[2.25rem] bg-neutral-950 shadow-[0_35px_120px_rgba(0,0,0,.5)] sm:m-5 sm:min-h-[calc(100vh-2.5rem)]">
				<video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover">
					<source src={backgroundVideo} type="video/mp4" />
				</video>
				<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,9,.97),rgba(5,7,9,.82)_50%,rgba(5,7,9,.5))]" />
				<div className="landing-dot-field pointer-events-none absolute inset-0" />
				<div className="relative z-10 flex min-h-[calc(100vh-1.5rem)] flex-col sm:min-h-[calc(100vh-2.5rem)]">
					<header className="mx-4 mt-4 flex items-center justify-between rounded-2xl bg-black/25 px-4 py-3 backdrop-blur-xl sm:mx-6 sm:mt-6 lg:mx-10">
						<button onClick={onEnterConsole} className="flex items-center gap-3 text-left">
							<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[.08] text-xs font-semibold">V</span>
							<span className="text-xs font-semibold">Verrazano</span>
						</button>
						<button onClick={onEnterConsole} className="rounded-xl bg-white/[.08] px-4 py-2.5 text-[10px] font-semibold transition hover:bg-white hover:text-neutral-950">
							Open workspace
						</button>
					</header>

					<div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-6 py-14 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
						<div className="max-w-2xl">
							<p className="m-0 text-[9px] font-semibold uppercase tracking-[.2em] text-white/40">AI work, grounded in your computer</p>
							<h1 className="m-0 mt-5 text-5xl font-semibold leading-[1.01] tracking-[-.055em] sm:text-6xl lg:text-7xl">Give agents a safe place to build real things.</h1>
							<p className="m-0 mt-6 max-w-xl text-sm leading-7 text-white/60">Connect selected folders to a private workspace. Let the GPT bridge work with the files that matter, build inside controlled roots, and return a verified preview without gaining access to everything else.</p>
							<div className="mt-8 flex flex-wrap items-center gap-4">
								<button onClick={onEnterConsole} className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-neutral-950 shadow-[0_14px_40px_rgba(255,255,255,.12)]">
									Start a workspace
									<HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.8} />
								</button>
								<span className="text-[9px] text-white/35">Explore first. Connect your computer later.</span>
							</div>
						</div>
						<div className="overflow-hidden rounded-[2rem] bg-black/25 p-2 shadow-[0_28px_90px_rgba(0,0,0,.35)] backdrop-blur-xl">
							<LandingWorkspaceSimulation />
						</div>
					</div>
				</div>
			</section>
			<LandingSecondarySections onEnterConsole={onEnterConsole} />
		</main>
	);
}
