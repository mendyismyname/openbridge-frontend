//B"H
//Boruch Hashem
//Blessed is He

import { useEffect, useState } from 'react';
import {
	activateRoot,
	createRoot,
	listWorkspace,
	loadRoots,
	loadWorkspace,
	updateRoot,
	type CreateWorkspaceInput,
	type WorkspaceEntry,
	type WorkspaceInfo,
	type WorkspaceRoot
} from '../api/workspaceClient';
import { useWorkspaceDocuments } from './useWorkspaceDocuments';

/**
 * Keeps workspace identity and navigation grounded in OpenBridge. The Awtsmoos
 * renews every root; Awtsmoos.com preserves names, context, and selected paths.
 */
export function useWorkspaceFiles() {
	const [roots, setRoots] = useState<WorkspaceRoot[]>([]);
	const [workspace, setWorkspace] = useState<WorkspaceInfo | null>(null);
	const [path, setPath] = useState('.');
	const [entries, setEntries] = useState<WorkspaceEntry[]>([]);
	const [query, setQuery] = useState('');
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const activeRoot = roots.find((root) => root.active) || roots[0];
	const documents = useWorkspaceDocuments(activeRoot);

	const refresh = async (nextPath = path, rootId = activeRoot?.id) => {
		if (!rootId) {
			setLoading(false);
			setError('No workspace is connected yet.');
			return;
		}
		setLoading(true);
		setError('');
		try {
			const [workspaceInfo, listing] = await Promise.all([loadWorkspace(rootId), listWorkspace(nextPath, rootId)]);
			setWorkspace(workspaceInfo);
			setEntries(listing.entries);
			setPath(nextPath);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not load this workspace.');
		} finally {
			setLoading(false);
		}
	};

	const reloadRoots = async (preferredId?: string) => {
		const nextRoots = await loadRoots();
		setRoots(nextRoots);
		const nextRoot = nextRoots.find((root) => root.id === preferredId) || nextRoots.find((root) => root.active) || nextRoots[0];
		return nextRoot;
	};
	const initialize = async () => {
		setLoading(true);
		try {
			const nextRoot = await reloadRoots();
			if (!nextRoot) throw new Error('No workspace is connected yet.');
			await refresh('.', nextRoot.id);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not connect to OpenBridge.');
			setLoading(false);
		}
	};

	useEffect(() => {
		void initialize();
	}, []);

	const changeRoot = async (rootId: string) => {
		await activateRoot(rootId);
		await reloadRoots(rootId);
		documents.resetDocuments();
		setQuery('');
		await refresh('.', rootId);
	};
	const createWorkspace = async (input: CreateWorkspaceInput) => {
		const created = await createRoot(input);
		await activateRoot(created.id);
		await reloadRoots(created.id);
		documents.resetDocuments();
		setQuery('');
		await refresh('.', created.id);
		return created;
	};
	const updateWorkspace = async (id: string, changes: Partial<Pick<WorkspaceRoot, 'name' | 'context' | 'includedPaths' | 'permissions'>>) => {
		const updated = await updateRoot(id, changes);
		await reloadRoots(id);
		if (updated.id === activeRoot?.id) await refresh(path, updated.id);
		return updated;
	};
	const openEntry = async (entry: WorkspaceEntry) => {
		if (entry.type === 'directory') {
			await refresh(entry.path);
			return;
		}
		await documents.openPath(entry.path);
	};

	return {
		roots, activeRoot, workspace, path, entries, query, loading,
		saving: documents.saving, error: error || documents.documentError,
		documents: documents.documents, activePath: documents.activePath,
		activeDocument: documents.activeDocument, setQuery,
		setActivePath: documents.setActivePath, refresh, reload: initialize,
		changeRoot, createWorkspace, updateWorkspace, openEntry,
		openPath: documents.openPath, updateDocument: documents.updateDocument,
		closeDocument: documents.closeDocument, saveDocument: documents.saveDocument
	};
}
