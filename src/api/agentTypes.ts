export interface AgentConfig {
	workspaceRoot: string;
	agentConfigured: boolean;
	agentModel: string;
}

export interface WorkspaceInfo {
	name?: string;
	path?: string;
}

export interface FileEntry {
	name?: string;
	path?: string;
	type?: string;
}

export interface AgentSnapshot {
	tasks?: unknown[];
	missions?: unknown[];
	processes?: unknown[];
	activity?: AgentEvent[];
}

export interface AgentEvent {
	message?: string;
	status?: string;
	timestamp?: string | number;
}

export interface AgentBridgeState {
	status: 'connecting' | 'online' | 'offline';
	config: AgentConfig | null;
	workspace: WorkspaceInfo | null;
	files: FileEntry[];
	snapshot: AgentSnapshot | null;
	activity: AgentEvent[];
	error: string;
}
