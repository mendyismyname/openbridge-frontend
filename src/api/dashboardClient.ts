//B"H
//Boruch Hashem
//Blessed is He

export interface DashboardEntry {
	id: string;
	externalId?: string;
	createdAt: string;
	source?: string;
	type?: string;
	title?: string;
	summary?: string;
	message?: string;
	status?: string;
	taskId?: string;
	metadata?: Record<string, unknown>;
}

export interface DashboardArtifact {
	id: string;
	name: string;
	type: string;
	content: string;
}

export interface DashboardTask {
	id: string;
	title: string;
	description?: string;
	status: string;
	action: string;
	kind?: string;
	createdAt: string;
	sourceType?: string | null;
	sourceId?: string | null;
	logs?: string[];
	artifacts?: DashboardArtifact[];
	result?: { ok?: boolean; summary?: string };
}

export interface DashboardDevice {
	id: string;
	name: string;
	type: string;
	platform: string;
	arch: string;
	status: string;
	lastSeenAt: string;
	version: string;
	capabilities: string[];
}

export interface DashboardSync {
	lastImportedAt?: string;
	cursor?: string;
	[key: string]: unknown;
}

export interface TaskReconcileSummary {
	checked: number;
	resumed: number;
	interrupted: number;
	awaitingApproval: number;
}

export interface DashboardBootstrap {
	profile: Record<string, unknown>;
	settings: Record<string, unknown>;
	thread: DashboardEntry[];
	reports: DashboardEntry[];
	tasks: DashboardTask[];
	devices: DashboardDevice[];
	sync: DashboardSync;
	modules: Array<{ id: string; title: string; enabled: boolean }>;
	installer: { commands: Record<string, string>; steps: string[] };
}

export interface CreateDashboardTaskInput {
	title: string;
	description?: string;
	action?: string;
	kind?: string;
	requiresApproval?: boolean;
	sourceType?: string;
	sourceId?: string;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
	const response = await fetch(path, {
		...options,
		headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
	});
	const payload = await response.json();
	if (!response.ok) throw new Error(payload.error?.message || `Request failed (${response.status})`);
	return payload as T;
}

export const loadDashboard = () => request<DashboardBootstrap>('/api/openbridge/bootstrap');
export const reconcileTasks = () => request<{ ok: true; summary: TaskReconcileSummary }>('/api/openbridge/tasks/reconcile', { method: 'POST' });
export const appendThread = (message: string, source = 'user', type = 'message') => request('/api/openbridge/thread', { method: 'POST', body: JSON.stringify({ message, source, type }) });
export const createDashboardTask = (input: CreateDashboardTaskInput) => request<{ ok: true; task: DashboardTask }>('/api/openbridge/tasks', { method: 'POST', body: JSON.stringify(input) });
export const createTask = (title: string, action = 'agent-status', requiresApproval = true) => createDashboardTask({ title, action, requiresApproval });
export const createDeviceTask = (id: string, action: string) => request(`/api/openbridge/devices/${id}/tasks`, { method: 'POST', body: JSON.stringify({ action }) });
export const taskAction = (id: string, action: 'approve' | 'cancel' | 'claim' | 'complete' | 'fail') => request(`/api/openbridge/tasks/${id}/${action}`, { method: 'POST' });
export const saveSection = (section: 'profile' | 'settings', value: Record<string, unknown>) => request(`/api/openbridge/${section}`, { method: 'PUT', body: JSON.stringify(value) });
export const importMirrorBundle = (bundle: Record<string, unknown>) => request('/api/openbridge/sync/import', { method: 'POST', body: JSON.stringify(bundle) });
export const exportMirrorBundle = (after?: string) => request<{ bundle: Record<string, unknown> }>(`/api/openbridge/sync/export${after ? `?after=${encodeURIComponent(after)}` : ''}`);
