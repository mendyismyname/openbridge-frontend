//B"H

export interface WorkflowResult {
	command: string;
	args: string[];
	cwd: string;
	exitCode: number | null;
	signal: string | null;
	timedOut: boolean;
	durationMs: number;
	stdout: string;
	stderr: string;
	stdoutTruncated: boolean;
	stderrTruncated: boolean;
}

async function request<T>(path: string, options: RequestInit): Promise<T> {
	const response = await fetch(path, options);
	const payload = await response.json();
	if (!response.ok) throw new Error(payload.error?.message || `Request failed (${response.status})`);
	return payload as T;
}

export const runWorkflow = async (input: { rootId: string; command: string; args: string[]; cwd: string; timeoutMs?: number }) => {
	const payload = await request<{ result: WorkflowResult }>('/api/commands/run', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(input)
	});
	return payload.result;
};
