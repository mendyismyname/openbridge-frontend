//B"H

export interface AuthUser {
	id: string;
	email: string;
	displayName: string;
	createdAt: string;
}

interface AuthResponse {
	ok: boolean;
	user: AuthUser | null;
	delivery?: string;
	devCode?: string;
}

async function request(path: string, options: RequestInit = {}) {
	const response = await fetch(path, {
		...options,
		headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
	});
	const payload = await response.json();
	if (!response.ok) throw new Error(payload.error?.message || `Request failed (${response.status})`);
	return payload as AuthResponse;
}

const body = (value: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(value) });

export const loadSession = async () => (await request('/api/auth/session')).user;
export const registerAccount = async (input: { email: string; displayName: string; secret: string; secretType: 'password' | 'pin' }) => (await request('/api/auth/register', body(input))).user;
export const loginAccount = async (input: { email: string; secret: string }) => (await request('/api/auth/login', body(input))).user;
export const requestOtp = async (email: string) => request('/api/auth/otp/request', body({ email }));
export const verifyOtp = async (email: string, code: string) => (await request('/api/auth/otp/verify', body({ email, code }))).user;
export const logoutAccount = async () => request('/api/auth/logout', { method: 'POST' });
