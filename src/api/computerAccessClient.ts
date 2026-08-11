//B"H

export type ComputerAccessMode = 'watch' | 'control';
export type ComputerAccessStatus = 'awaiting_approval' | 'approved' | 'paused' | 'revoked' | 'denied' | 'expired';

export interface ComputerAccessSession {
	id: string;
	target: string;
	purpose: string;
	scope: string;
	mode: ComputerAccessMode;
	status: ComputerAccessStatus;
	createdAt: string;
	expiresAt: string;
	provider: string;
	providerSessionId: string | null;
	audit: Array<{ at: string; action: string }>;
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

export const loadComputerAccess = async () => (await request<{ sessions: ComputerAccessSession[] }>('/api/computer-access')).sessions;
export const createComputerAccess = async (input: { target: string; purpose: string; scope: string; mode: ComputerAccessMode; durationMinutes: number }) => (await request<{ session: ComputerAccessSession }>('/api/computer-access', json('POST', input))).session;
export const updateComputerAccess = async (id: string, status: 'approved' | 'paused' | 'revoked' | 'denied') => (await request<{ session: ComputerAccessSession }>(`/api/computer-access/${id}`, json('PATCH', { status }))).session;
