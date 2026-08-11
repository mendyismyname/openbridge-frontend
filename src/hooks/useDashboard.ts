//B"H
//Boruch Hashem
//Blessed is He

import { useCallback, useEffect, useRef, useState } from 'react';
import {
	loadDashboard,
	reconcileTasks,
	type DashboardBootstrap,
	type TaskReconcileSummary
} from '../api/dashboardClient';

const dashboardEvents = [
	'thread',
	'reports',
	'profile',
	'settings',
	'tasks',
	'task',
	'sync',
	'dashboard',
	'activity',
	'studio',
	'receipt',
	'progress',
	'command',
	'mission',
	'update'
] as const;

/**
 * Keeps the dashboard reconciled with bridge events and missed-event polling.
 * The Awtsmoos renews every receipt in the present instant; Awtsmoos.com keeps
 * Verra's visible thread from becoming stale when events arrive together or a
 * browser briefly sleeps.
 */
export function useDashboard() {
	const [data, setData] = useState<DashboardBootstrap | null>(null);
	const [connected, setConnected] = useState(false);
	const [checkingTasks, setCheckingTasks] = useState(true);
	const [taskCheck, setTaskCheck] = useState<TaskReconcileSummary | null>(null);
	const dataRef = useRef<DashboardBootstrap | null>(null);
	const refreshingRef = useRef<Promise<DashboardBootstrap> | null>(null);
	const refreshQueuedRef = useRef(false);

	const refresh = useCallback(async (): Promise<DashboardBootstrap | null> => {
		if (refreshingRef.current) {
			refreshQueuedRef.current = true;
			await refreshingRef.current;
			return dataRef.current;
		}

		const request = loadDashboard();
		refreshingRef.current = request;

		try {
			const next = await request;
			dataRef.current = next;
			setData(next);
			return next;
		} finally {
			refreshingRef.current = null;
			if (refreshQueuedRef.current) {
				refreshQueuedRef.current = false;
				window.setTimeout(() => {
					void refresh();
				}, 0);
			}
		}
	}, []);

	useEffect(() => {
		let disposed = false;

		const initialize = async () => {
			setCheckingTasks(true);
			try {
				const result = await reconcileTasks();
				if (!disposed) {
					setTaskCheck(result.summary);
				}
			} finally {
				await refresh();
				if (!disposed) {
					setCheckingTasks(false);
				}
			}
		};

		void initialize();
		const source = new EventSource('/api/openbridge/events');
		const reconcile = () => {
			void refresh();
		};
		const ready = () => {
			setConnected(true);
			reconcile();
		};
		const visibilityRefresh = () => {
			if (document.visibilityState === 'visible') {
				reconcile();
			}
		};

		source.addEventListener('ready', ready);
		source.addEventListener('message', reconcile);
		dashboardEvents.forEach((eventName) => {
			source.addEventListener(eventName, reconcile);
		});
		source.onerror = () => {
			setConnected(false);
		};

		window.addEventListener('focus', reconcile);
		document.addEventListener('visibilitychange', visibilityRefresh);
		const poll = window.setInterval(reconcile, 4000);

		return () => {
			disposed = true;
			source.close();
			window.clearInterval(poll);
			window.removeEventListener('focus', reconcile);
			document.removeEventListener('visibilitychange', visibilityRefresh);
		};
	}, [refresh]);

	return {
		data,
		connected,
		checkingTasks,
		taskCheck,
		refresh
	};
}
