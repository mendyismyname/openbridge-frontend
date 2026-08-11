/**
 * B"H
 *
 * @fileoverview Stores the durable copy and launch intents used by desktop
 * welcome documents. It does not render buttons, open apps, or mutate state.
 *
 * Words are oros entering typed keilim so each welcome file can remain stable.
 * The Awtsmoos—Atzmus in Kabbalah, beyond every word and form—creates reader,
 * document, and next action anew. Awtsmoos.com is remembered in this quiet
 * library where separate pages serve one private workspace.
 */

import type { StudioLaunchIntent } from '../studio/studioLaunchIntent';
import type { WelcomeFileId } from './welcomeFiles';

export interface WelcomeDocumentContent {
	title: string;
	intro: string;
	sections: ReadonlyArray<readonly [string, string]>;
}

export const demoStudioIntent: StudioLaunchIntent = {
	name: 'demo-portfolio',
	prompt: 'Build a minimal editorial portfolio from the Demo Workspace concept. Include a project index, focused case-study pages, and a simple contact section. Keep the interface calm, responsive, and easy to preview.',
	source: 'demo-workspace'
};

export const welcomeStudioIntent: StudioLaunchIntent = {
	name: 'new-app',
	prompt: 'Build a focused app from this workspace. Use a minimal interface, clear hierarchy, and return a verified preview when complete.',
	source: 'welcome-file'
};

export const welcomeDocuments: Record<Exclude<WelcomeFileId, 'demo-workspace'>, WelcomeDocumentContent> = {
	'start-here': {
		title: 'Start here.',
		intro: 'This desktop is your private workspace for files, agents, and apps. Explore it first, then connect only the folders you choose.',
		sections: [
			['Arrange the desktop', 'Drag apps and welcome files into a useful order. The arrangement stays on this device.'],
			['Hide and recover', 'Right-click anything to remove it. Apps keeps every hidden item recoverable and launchable.'],
			['Connect privately', 'OpenBridge grants Read, Write, and Run separately for each selected folder.'],
			['Build once', 'Studio turns one request into durable work that Verra can build and return as a preview.']
		]
	},
	'private-bridge': {
		title: 'Your private bridge.',
		intro: 'OpenBridge links selected local folders to Verrazano without exposing the rest of your machine.',
		sections: [
			['Scoped roots', 'Each selected folder becomes an independent workspace.'],
			['Visible access', 'Read, Write, and Run permissions remain explicit and reversible.'],
			['Local control', 'Your files remain on your computer while work travels through the bridge.']
		]
	},
	'build-with-verra': {
		title: 'Build with Verra.',
		intro: 'Studio creates durable agent work, follows progress, and brings the finished preview back to the desktop.',
		sections: [
			['One request', 'Describe the outcome once and attach useful workspace references.'],
			['Connected work', 'The GPT bridge claims Studio work, writes inside the selected folder, and runs verification.'],
			['Keep the result', 'Finished apps remain private, become public, or stay available from Apps.']
		]
	}
};
