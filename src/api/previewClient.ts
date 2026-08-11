//B"H

export type PreviewType = 'file' | 'folder' | 'app';
export type PreviewStatus = 'active' | 'expired' | 'revoked';

export interface PreviewRecord {
	id: string;
	type: PreviewType;
	title: string;
	rootId: string | null;
	path: string | null;
	url: string | null;
	createdAt: string;
	expiresAt: string;
	revokedAt: string | null;
	status: PreviewStatus;
	sharePath: string;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
	const response = await fetch(path, options);
	const payload = await response.json();
	if (!response.ok) throw new Error(payload.error?.message || `Request failed (${response.status})`);
	return payload as T;
}

const json = (method: string, body: unknown): RequestInit => ({
	method,
	headers: { 'Content-Type': 'application/json' },
	body: JSON.stringify(body)
});

export const loadPreviews = async () => (await request<{ previews: PreviewRecord[] }>('/api/previews')).previews;
export const createPreview = async (input: { type: PreviewType; title?: string; rootId?: string; path?: string; url?: string; ttlMinutes: number }) => (await request<{ preview: PreviewRecord }>('/api/previews', json('POST', input))).preview;
export const revokePreview = async (id: string) => request(`/api/previews/${id}`, { method: 'DELETE' });
