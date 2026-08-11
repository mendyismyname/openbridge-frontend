//B"H

export interface StudioReference {
	path: string;
	name: string;
	type: 'file' | 'directory';
}

export interface StudioAppRecord {
	id: string;
	userId: string;
	name: string;
	folder: string;
	rootId: string;
	framework: string;
	prompt: string;
	references: StudioReference[];
	status: string;
	previewUrl: string;
	visibility: 'private' | 'public';
	onDesktop: boolean;
	authMode: string;
	dataMode: string;
	createdAt: string;
	updatedAt: string;
}

async function request(path: string, options: RequestInit = {}) {
	const guest = localStorage.getItem('verrazano_guest_mode') === 'true';
	const response = await fetch(path, {
		...options,
		headers: {
			'Content-Type': 'application/json',
			...(guest ? { 'x-verrazano-guest': 'true' } : {}),
			...(options.headers || {})
		}
	});
	const payload = await response.json();
	if (!response.ok) throw new Error(payload.error?.message || `Request failed (${response.status})`);
	return payload;
}

export const loadStudioApps = async (): Promise<StudioAppRecord[]> => (await request('/api/studio/apps')).apps || [];

export const createStudioApp = async (input: Partial<StudioAppRecord>): Promise<StudioAppRecord> => (
	await request('/api/studio/apps', { method: 'POST', body: JSON.stringify(input) })
).app;

export const updateStudioApp = async (id: string, changes: Partial<StudioAppRecord>): Promise<StudioAppRecord> => (
	await request(`/api/studio/apps/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(changes) })
).app;

export const removeStudioApp = async (id: string): Promise<void> => {
	await request(`/api/studio/apps/${encodeURIComponent(id)}`, { method: 'DELETE' });
};
