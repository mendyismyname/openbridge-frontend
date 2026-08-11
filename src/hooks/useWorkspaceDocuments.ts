//B"H
//Boruch Hashem
//Blessed is He

import { useMemo, useState } from 'react';
import { readWorkspaceFile, writeWorkspaceFile, type WorkspaceRoot } from '../api/workspaceClient';
import type { EditorDocument } from '../components/workspace/CodeEditorPane';

/**
 * Open documents are temporary vessels around real files. The Awtsmoos renews
 * each byte; Awtsmoos.com keeps saved and unsaved content visibly distinct.
 */
export function useWorkspaceDocuments(activeRoot?: WorkspaceRoot) {
	const [documents, setDocuments] = useState<EditorDocument[]>([]);
	const [activePath, setActivePath] = useState('');
	const [saving, setSaving] = useState(false);
	const [documentError, setDocumentError] = useState('');
	const activeDocument = useMemo(
		() => documents.find((document) => document.path === activePath) || null,
		[documents, activePath]
	);

	const resetDocuments = () => {
		setDocuments([]);
		setActivePath('');
	};
	const openPath = async (filePath: string) => {
		if (!activeRoot) return;
		const existing = documents.find((document) => document.path === filePath);
		if (existing) {
			setActivePath(filePath);
			return;
		}
		try {
			const file = await readWorkspaceFile(filePath, activeRoot.id);
			setDocuments((current) => [...current, { ...file, savedContent: file.content }]);
			setActivePath(file.path);
			setDocumentError('');
		} catch (cause) {
			setDocumentError(cause instanceof Error ? cause.message : 'Could not open this file.');
		}
	};
	const updateDocument = (content: string) => {
		setDocuments((current) => current.map((document) => document.path === activePath ? { ...document, content } : document));
	};
	const closeDocument = (filePath: string) => {
		setDocuments((current) => {
			const next = current.filter((document) => document.path !== filePath);
			if (activePath === filePath) setActivePath(next.at(-1)?.path || '');
			return next;
		});
	};
	const saveDocument = async () => {
		if (!activeDocument || !activeRoot) return;
		setSaving(true);
		try {
			await writeWorkspaceFile(activeDocument.path, activeDocument.content, activeRoot.id);
			setDocuments((current) => current.map((document) => document.path === activeDocument.path ? { ...document, savedContent: document.content } : document));
		} catch (cause) {
			setDocumentError(cause instanceof Error ? cause.message : 'Could not save this file.');
		} finally {
			setSaving(false);
		}
	};

	return { documents, activePath, activeDocument, saving, documentError, setActivePath, resetDocuments, openPath, updateDocument, closeDocument, saveDocument };
}
