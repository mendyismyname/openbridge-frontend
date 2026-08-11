//B"H

export type ToolRisk = 'safe' | 'approval' | 'restricted';

export interface ToolCapability {
	id: string;
	name: string;
	description: string;
	risk: ToolRisk;
	group: 'Workspace' | 'Preview' | 'Browser' | 'Computer' | 'Automation' | 'Missions';
	action: string;
}

export const primaryCapabilities: ToolCapability[] = [
	{ id: 'browse-files', name: 'Browse files', description: 'Open approved local and virtual workspace files.', risk: 'safe', group: 'Workspace', action: 'Open workspace' },
	{ id: 'edit-code', name: 'Edit code', description: 'Use the Verrazano editor with backup-aware saves.', risk: 'approval', group: 'Workspace', action: 'Open editor' },
	{ id: 'share-preview', name: 'Share a preview', description: 'Create a scoped link for a file, folder, or local app.', risk: 'approval', group: 'Preview', action: 'Create preview' },
	{ id: 'inspect-browser', name: 'Use the browser', description: 'Navigate, inspect, capture, and verify a web experience.', risk: 'approval', group: 'Browser', action: 'Open browser tools' },
	{ id: 'computer-access', name: 'Access a computer', description: 'Request time-limited watch or control access.', risk: 'restricted', group: 'Computer', action: 'Request access' },
	{ id: 'run-workflow', name: 'Run a workflow', description: 'Execute approved commands and bounded automation.', risk: 'approval', group: 'Automation', action: 'Choose workflow' },
	{ id: 'start-mission', name: 'Start a mission', description: 'Give Verra a durable goal with checkpoints and evidence.', risk: 'approval', group: 'Missions', action: 'Create mission' }
];

export const advancedCapabilities: ToolCapability[] = [
	{ id: 'remote-drive', name: 'Browse a remote drive', description: 'Read an owner-scoped mounted workspace.', risk: 'safe', group: 'Workspace', action: 'Browse drives' },
	{ id: 'virtual-files', name: 'Manage virtual files', description: 'Create and update files in Verrazano virtual space.', risk: 'approval', group: 'Workspace', action: 'Open virtual files' },
	{ id: 'preview-access', name: 'Manage preview access', description: 'Grant, revoke, and audit scoped preview sharing.', risk: 'approval', group: 'Preview', action: 'Manage shares' },
	{ id: 'browser-diagnostics', name: 'Check browser connection', description: 'Diagnose whether browser control is ready.', risk: 'safe', group: 'Browser', action: 'Run check' },
	{ id: 'command-batch', name: 'Run command batch', description: 'Execute several allowlisted commands as one receipt.', risk: 'restricted', group: 'Automation', action: 'Prepare batch' },
	{ id: 'mission-report', name: 'Review mission evidence', description: 'Open checkpoints, receipts, previews, and outcomes.', risk: 'safe', group: 'Missions', action: 'Open report' }
];
