import { useCallback, useEffect, useState } from 'react';
import { loadAgentOverview } from '../api/agentClient';
import type { AgentBridgeState, AgentEvent, AgentSnapshot } from '../api/agentTypes';

const initialState: AgentBridgeState = {
	status: 'connecting',
	config: null,
	workspace: null,
	files: [],
	snapshot: null,
	activity: [],
	error: ''
};

export function useAgentBridge() {
	const [state, setState] = useState<AgentBridgeState>(initialState);

	const refresh = useCallback(async () => {
		try {
			const overview = await loadAgentOverview();
			setState((current) => ({ ...current, ...overview, status: 'online', error: '' }));
		} catch (error) {
			setState((current) => ({
				...current,
				status: 'offline',
				error: error instanceof Error ? error.message : 'Agent unavailable'
			}));
		}
	}, []);

	useEffect(() => {
		void refresh();
		const source = new EventSource('/api/events');
		source.onopen = () => setState((current) => ({ ...current, status: 'online' }));
		source.onerror = () => setState((current) => ({ ...current, status: 'connecting' }));
		source.addEventListener('snapshot', (event) => {
			const snapshot = JSON.parse(event.data) as AgentSnapshot;
			setState((current) => ({ ...current, snapshot }));
		});
		const appendEvent = (event: MessageEvent) => {
			const entry = JSON.parse(event.data) as AgentEvent;
			setState((current) => ({ ...current, activity: [entry, ...current.activity].slice(0, 20) }));
		};
		['activity', 'task', 'mission', 'process', 'health'].forEach((name) => {
			source.addEventListener(name, appendEvent as EventListener);
		});
		return () => source.close();
	}, [refresh]);

	return { state, refresh };
}
