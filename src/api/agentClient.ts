import type { AgentConfig, FileEntry, WorkspaceInfo } from './agentTypes';

const storedToken = () => localStorage.getItem('openbridge-token') || '';

function createHeaders(extra: HeadersInit = {}): HeadersInit {
	const token = storedToken();
	return token ? { ...extra, 'X-OpenBridge-Token': token } : extra;
}

export async function agentRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
	const response = await fetch(path, {
		...options,
		headers: createHeaders(options.headers)
	});
	const payload = await response.json();
	if (!response.ok) {
		throw new Error(payload.error?.message || `Agent request failed (${response.status})`);
	}
	return payload as T;
}

export async function loadAgentOverview() {
	const [configPayload, workspacePayload, filesPayload] = await Promise.all([
		agentRequest<{ config: AgentConfig }>('/api/config'),
		agentRequest<{ workspace: WorkspaceInfo }>('/api/workspace'),
		agentRequest<{ items?: FileEntry[]; entries?: FileEntry[] }>('/api/files?path=.&depth=2')
	]);
	return {
		config: configPayload.config,
		workspace: workspacePayload.workspace,
		files: filesPayload.items || filesPayload.entries || []
	};
}

export async function runAgentCommand(command: string, args: string[]) {
	return agentRequest<{ result: { stdout?: string; stderr?: string; exitCode?: number } }>(
		'/api/commands/run',
		{
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ command, args })
		}
	);
}
