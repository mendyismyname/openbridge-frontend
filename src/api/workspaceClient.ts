//B"H
//Boruch Hashem
//Blessed is He

export interface RootPermissions {
	read: boolean;
	write: boolean;
	run: boolean;
}

export interface WorkspaceRoot {
	id: string;
	name: string;
	path: string;
	permissions: RootPermissions;
	context: string;
	includedPaths: string[];
	active: boolean;
	isDefault: boolean;
	createdAt: string;
	updatedAt: string;
}

export interface RootFolderEntry {
	name: string;
	path: string;
	type: 'directory' | 'file' | 'other';
	size?: number;
}

export interface RootFolderBrowser {
	currentPath: string;
	parentPath: string | null;
	folders: Array<{ name: string; path: string }>;
	entries: RootFolderEntry[];
	locations: Array<{ id: string; name: string; path: string }>;
}

export interface WorkspaceInfo {
	root: string;
	rootId: string;
	name: string;
	permissions: RootPermissions;
	context: string;
	includedPaths: string[];
	exists: boolean;
	isDirectory: boolean;
	modifiedAt?: string;
}

export interface WorkspaceEntry {
	path: string;
	name: string;
	type: 'directory' | 'file' | 'symlink' | 'other';
	size?: number;
	modifiedAt?: string;
}

export interface WorkspaceListing {
	root: string;
	rootId: string;
	entries: WorkspaceEntry[];
}

export interface WorkspaceFile {
	path: string;
	content: string;
	bytes: number;
	modifiedAt: string;
	rootId: string;
}

export interface CreateWorkspaceInput {
	name: string;
	path: string;
	permissions: RootPermissions;
	context?: string;
	includedPaths?: string[];
	makeDefault?: boolean;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
	const response = await fetch(path, options);
	const payload = await response.json();
	if (!response.ok) throw new Error(payload.error?.message || `Request failed (${response.status})`);
	return payload as T;
}

const json = (method: string, body: unknown): RequestInit => ({ method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const query = (values: Record<string, string | undefined>) => {
	const result = new URLSearchParams();
	Object.entries(values).forEach(([key, value]) => {
		if (value) result.set(key, value);
	});
	return result.toString();
};

export const loadRoots = async () => (await request<{ roots: WorkspaceRoot[] }>('/api/roots')).roots;
export const browseRootFolders = async (folderPath?: string) => (await request<{ browser: RootFolderBrowser }>(`/api/root-picker?${query({ path: folderPath })}`)).browser;
export const createRoot = async (input: CreateWorkspaceInput) => (await request<{ root: WorkspaceRoot }>('/api/roots', json('POST', input))).root;
export const updateRoot = async (id: string, changes: Partial<Pick<WorkspaceRoot, 'name' | 'permissions' | 'context' | 'includedPaths'>>) => (await request<{ root: WorkspaceRoot }>(`/api/roots/${id}`, json('PATCH', changes))).root;
export const activateRoot = async (id: string) => (await request<{ root: WorkspaceRoot }>(`/api/roots/${id}/activate`, json('POST', {}))).root;
export const setDefaultRoot = async (id: string) => (await request<{ root: WorkspaceRoot }>(`/api/roots/${id}/default`, json('POST', {}))).root;
export const removeRoot = async (id: string) => request(`/api/roots/${id}`, { method: 'DELETE' });
export const loadWorkspace = async (rootId?: string) => (await request<{ workspace: WorkspaceInfo }>(`/api/workspace?${query({ rootId })}`)).workspace;
export const listWorkspace = async (relativePath = '.', rootId?: string) => request<WorkspaceListing>(`/api/files?${query({ path: relativePath, depth: '0', rootId })}`);
export const readWorkspaceFile = async (relativePath: string, rootId?: string) => request<WorkspaceFile>(`/api/file?${query({ path: relativePath, rootId })}`);
export const rawWorkspaceFileUrl = (relativePath: string, rootId?: string) => `/api/raw-file?${query({ path: relativePath, rootId })}`;
export const writeWorkspaceFile = async (relativePath: string, content: string, rootId?: string) => request('/api/file', json('PUT', { path: relativePath, content, rootId }));
export const renameWorkspaceEntry = async (path: string, newName: string, rootId?: string) => request('/api/file-actions', json('POST', { action: 'rename', path, newName, rootId }));
export const duplicateWorkspaceEntry = async (path: string, rootId?: string) => request('/api/file-actions', json('POST', { action: 'duplicate', path, rootId }));
export const trashWorkspaceEntry = async (path: string, rootId?: string) => request('/api/file-actions', json('POST', { action: 'trash', path, rootId }));
