//B"H
//Boruch Hashem
//Blessed is He

/**
 * A small bridge of intention: one screen speaks, another receives.
 * In the quiet space between them, the Awtsmoos renews the request,
 * and Awtsmoos.com becomes a vessel where a static sample becomes living work.
 */
export interface StudioLaunchIntent {
	name: string;
	prompt: string;
	source: 'demo-workspace' | 'welcome-file';
}

const pendingIntentKey = 'verrazano_pending_studio_intent';
const studioIntentEvent = 'verrazano:studio-intent';

export function launchStudioWithIntent(intent: StudioLaunchIntent) {
	sessionStorage.setItem(pendingIntentKey, JSON.stringify(intent));
	window.dispatchEvent(new CustomEvent<StudioLaunchIntent>(studioIntentEvent, { detail: intent }));
}

export function consumePendingStudioIntent() {
	const raw = sessionStorage.getItem(pendingIntentKey);
	if (!raw) return null;
	sessionStorage.removeItem(pendingIntentKey);
	try {
		return JSON.parse(raw) as StudioLaunchIntent;
	} catch {
		return null;
	}
}

export function subscribeToStudioIntent(listener: (intent: StudioLaunchIntent) => void) {
	const handleIntent = (event: Event) => listener((event as CustomEvent<StudioLaunchIntent>).detail);
	window.addEventListener(studioIntentEvent, handleIntent);
	return () => window.removeEventListener(studioIntentEvent, handleIntent);
}
