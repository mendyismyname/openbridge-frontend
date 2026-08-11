/**
 * B"H
 *
 * @fileoverview Coordinates Studio form state, workspace discovery, durable app
 * records, task receipts, and launch intents. It does not render UI or perform
 * the bridge's file-writing work.
 *
 * This Tiferes controller harmonizes form, queue, and preview state. The
 * Awtsmoos—Atzmus in Kabbalah, beyond every vessel—creates each state change
 * from nothing, while Awtsmoos.com remembers the visible thread between them.
 */

import { useEffect, useMemo, useState } from 'react';
import {
	loadStudioApps,
	updateStudioApp,
	type StudioAppRecord,
	type StudioReference
} from '../../../api/studioAppsClient';
import { loadRoots, type WorkspaceRoot } from '../../../api/workspaceClient';
import { useDashboard } from '../../../hooks/useDashboard';
import { extractPreviewUrl, taskToAppStatus } from './studioBuildRequest';
import {
	consumePendingStudioIntent,
	subscribeToStudioIntent,
	type StudioLaunchIntent
} from './studioLaunchIntent';
import { queueStudioBuild } from './queueStudioBuild';

/**
 * Creates the complete nonvisual Studio controller used by the desktop app.
 * Loading failures become user-facing messages; task receipts remain the
 * source of truth for app status and preview URL.
 */
export function useStudioWorkspaceController() {
	const { data, refresh } = useDashboard();
	const [roots, setRoots] = useState<WorkspaceRoot[]>([]);
	const [apps, setApps] = useState<StudioAppRecord[]>([]);
	const [rootId, setRootId] = useState('');
	const [name, setName] = useState('new-app');
	const [framework, setFramework] = useState('Vite + React');
	const [authMode, setAuthMode] = useState('none');
	const [dataMode, setDataMode] = useState('json');
	const [prompt, setPrompt] = useState('');
	const [references, setReferences] = useState<StudioReference[]>([]);
	const [referencesOpen, setReferencesOpen] = useState(false);
	const [queueAppName, setQueueAppName] = useState('');
	const [message, setMessage] = useState('');
	const [submitting, setSubmitting] = useState(false);
	const tasks = useMemo(() => (
		data?.tasks || []
	).filter((task) => (
		task.sourceType === 'studio_project' && task.status !== 'cancelled'
	)), [data?.tasks]);
	const root = roots.find((workspaceRoot) => workspaceRoot.id === rootId);
	const workspaceReady = Boolean(
		root?.permissions.read && root.permissions.write && root.permissions.run
	);

	useEffect(() => {
		void loadRoots().then((nextRoots) => {
			setRoots(nextRoots);
			setRootId((nextRoots.find((workspaceRoot) => workspaceRoot.isDefault) || nextRoots[0])?.id || '');
		}).catch((cause) => {
			setMessage(cause instanceof Error ? cause.message : 'Could not load workspaces.');
		});
		void loadStudioApps().then(setApps).catch(() => setApps([]));
		const applyIntent = (intent: StudioLaunchIntent | null) => {
			if (!intent) return;
			setName(intent.name);
			setPrompt(intent.prompt);
			setMessage(intent.source === 'demo-workspace'
				? 'Demo request loaded. Choose a private workspace, then build.'
				: 'Build request loaded.');
		};
		applyIntent(consumePendingStudioIntent());
		return subscribeToStudioIntent(applyIntent);
	}, []);

	useEffect(() => {
		const pendingUpdates = apps.map((appRecord) => {
			const task = tasks.find((candidate) => candidate.sourceId === appRecord.id);
			if (!task) return null;
			const status = taskToAppStatus(task);
			const previewUrl = extractPreviewUrl(task) || appRecord.previewUrl;
			if (status === appRecord.status && previewUrl === appRecord.previewUrl) return null;
			return updateStudioApp(appRecord.id, { status, previewUrl });
		}).filter(Boolean) as Promise<StudioAppRecord>[];
		if (!pendingUpdates.length) return;
		void Promise.all(pendingUpdates).then((updatedApps) => {
			setApps((currentApps) => currentApps.map((appRecord) => (
				updatedApps.find((candidate) => candidate.id === appRecord.id) || appRecord
			)));
		});
	}, [apps, tasks]);

	const submit = async () => {
		if (!root || !workspaceReady || !prompt.trim() || !name.trim() || submitting) return;
		setSubmitting(true);
		setMessage('');
		try {
			const appRecord = await queueStudioBuild({ name, prompt, framework, authMode, dataMode, references, root });
			setApps((currentApps) => [appRecord, ...currentApps]);
			setQueueAppName(name);
			setPrompt('');
			setReferences([]);
			await refresh();
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'Could not queue this app.');
		} finally {
			setSubmitting(false);
		}
	};

	const changeRoot = (nextRootId: string) => {
		setRootId(nextRootId);
		setReferences([]);
	};

	return {
		roots, setRoots, apps, tasks, rootId, changeRoot, name, setName,
		framework, setFramework, authMode, setAuthMode, dataMode, setDataMode,
		prompt, setPrompt, references, setReferences, referencesOpen,
		setReferencesOpen, queueAppName, setQueueAppName, message, setMessage,
		submitting, workspaceReady, submit
	};
}
