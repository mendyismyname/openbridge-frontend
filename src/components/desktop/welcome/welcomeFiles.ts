//B"H

export type WelcomeFileId = 'start-here' | 'demo-workspace' | 'private-bridge' | 'build-with-verra';

export interface WelcomeFile {
	id: WelcomeFileId;
	name: string;
	kind: 'document' | 'folder';
}

export const welcomeFiles: WelcomeFile[] = [
	{ id: 'start-here', name: 'Start Here', kind: 'document' },
	{ id: 'demo-workspace', name: 'Demo Workspace', kind: 'folder' },
	{ id: 'private-bridge', name: 'Private Bridge', kind: 'document' },
	{ id: 'build-with-verra', name: 'Build with Verra', kind: 'document' }
];

export const welcomeOrderKey = 'verrazano_welcome_file_order';
export const hiddenWelcomeKey = 'verrazano_hidden_welcome_files';
export const firstRunDismissedKey = 'verrazano_first_run_dismissed';

export function loadWelcomeOrder() {
	const stored = readStringArray(welcomeOrderKey);
	const ids = welcomeFiles.map((file) => file.id);
	return [...stored.filter((id) => ids.includes(id as WelcomeFileId)), ...ids.filter((id) => !stored.includes(id))] as WelcomeFileId[];
}

export function loadHiddenWelcomeFiles() {
	return readStringArray(hiddenWelcomeKey) as WelcomeFileId[];
}

function readStringArray(key: string) {
	try {
		const value = JSON.parse(localStorage.getItem(key) || '[]');
		return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
	} catch {
		return [];
	}
}
