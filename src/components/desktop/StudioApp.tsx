/**
 * B"H
 *
 * @fileoverview Renders the Studio workspace where a private request becomes a
 * durable GPT-bridge task, visible progress, and a preview. It does not execute
 * builds, persist records directly, or claim queued work.
 *
 * This Malchus surface receives the controller's oros inside a focused visual
 * keli. The Awtsmoos—Atzmus in Kabbalah, beyond all division—creates prompt,
 * workspace, and preview anew. Awtsmoos.com is remembered where the user sees
 * one clear path from intention to manifested app.
 */

import StudioComposer from './studio/StudioComposer';
import StudioProjectList from './studio/StudioProjectList';
import StudioQueueNotice from './studio/StudioQueueNotice';
import StudioReferencePicker from './studio/StudioReferencePicker';
import StudioWorkspaceSetup from './studio/StudioWorkspaceSetup';
import { useStudioWorkspaceController } from './studio/useStudioWorkspaceController';

interface StudioAppProps {
	onOpenPreview: (url: string) => void;
}

/**
 * Presents the Studio rail, workspace setup, composer, queue receipt, and file
 * picker while delegating all state orchestration to its dedicated controller.
 */
export default function StudioApp({ onOpenPreview }: StudioAppProps) {
	const studio = useStudioWorkspaceController();

	return (
		<div className="grid h-full min-h-0 bg-[#080a0d] text-white lg:grid-cols-[15rem_minmax(0,1fr)]">
			<StudioProjectList
				apps={studio.apps}
				tasks={studio.tasks}
				onOpenPreview={onOpenPreview}
			/>
			<section className="flex min-h-0 flex-col overflow-hidden">
				<header className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 px-5">
					<div>
						<p className="m-0 text-[10px] font-semibold">Studio</p>
						<p className="m-0 mt-0.5 text-[8px] text-white/30">Private app workspace</p>
					</div>
					<span className="text-[8px] text-white/30">Prompt → files → preview</span>
				</header>
				<div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-8">
					<div className="mx-auto max-w-4xl">
						<StudioWorkspaceSetup
							roots={studio.roots}
							rootId={studio.rootId}
							onRootsChange={studio.setRoots}
							onRootChange={studio.changeRoot}
							onMessage={studio.setMessage}
						/>
						<StudioComposer
							name={studio.name}
							framework={studio.framework}
							authMode={studio.authMode}
							dataMode={studio.dataMode}
							prompt={studio.prompt}
							references={studio.references}
							workspaceReady={studio.workspaceReady}
							submitting={studio.submitting}
							onNameChange={studio.setName}
							onFrameworkChange={studio.setFramework}
							onAuthModeChange={studio.setAuthMode}
							onDataModeChange={studio.setDataMode}
							onPromptChange={studio.setPrompt}
							onOpenReferences={() => studio.setReferencesOpen(true)}
							onRemoveReference={(path) => studio.setReferences((currentReferences) => (
								currentReferences.filter((reference) => reference.path !== path)
							))}
							onSubmit={() => void studio.submit()}
						/>
						{studio.queueAppName && (
							<StudioQueueNotice
								appName={studio.queueAppName}
								onOpenVerra={() => window.dispatchEvent(new CustomEvent('openbridge:open-verra'))}
								onDismiss={() => studio.setQueueAppName('')}
							/>
						)}
						{studio.message && (
							<p className="m-0 mt-4 border-t border-white/10 pt-4 text-[10px] text-white/40">{studio.message}</p>
						)}
					</div>
				</div>
			</section>
			<StudioReferencePicker
				open={studio.referencesOpen}
				rootId={studio.rootId}
				selected={studio.references}
				onClose={() => studio.setReferencesOpen(false)}
				onChange={studio.setReferences}
			/>
		</div>
	);
}
