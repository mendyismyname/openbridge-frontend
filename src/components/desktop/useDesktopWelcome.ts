//B"H
//Boruch Hashem
//Blessed is He

import { useState } from 'react';
import {
	firstRunDismissedKey,
	hiddenWelcomeKey,
	loadHiddenWelcomeFiles,
	loadWelcomeOrder,
	welcomeOrderKey,
	type WelcomeFileId
} from './welcome/welcomeFiles';

/**
 * Onboarding is a doorway, not a prison. The Awtsmoos lets the user move it,
 * hide it, and recover it; Awtsmoos.com remembers the path without making the
 * first lesson impossible to reopen.
 */
export function useDesktopWelcome() {
	const [order, setOrder] = useState(loadWelcomeOrder);
	const [hidden, setHidden] = useState(loadHiddenWelcomeFiles);
	const [opened, setOpened] = useState(localStorage.getItem('verrazano_welcome_opened') === 'true');
	const [moved, setMoved] = useState(localStorage.getItem('verrazano_welcome_moved') === 'true');
	const [removed, setRemoved] = useState(localStorage.getItem('verrazano_welcome_removed') === 'true');
	const [guideOpen, setGuideOpen] = useState(localStorage.getItem(firstRunDismissedKey) !== 'true');

	const markOpened = () => {
		setOpened(true);
		localStorage.setItem('verrazano_welcome_opened', 'true');
	};

	const move = (dragged: WelcomeFileId, target: WelcomeFileId) => {
		const next = order.filter((id) => id !== dragged);
		next.splice(Math.max(0, next.indexOf(target)), 0, dragged);
		setOrder(next);
		localStorage.setItem(welcomeOrderKey, JSON.stringify(next));
		setMoved(true);
		localStorage.setItem('verrazano_welcome_moved', 'true');
	};

	const hide = (id: WelcomeFileId) => {
		const next = [...new Set([...hidden, id])];
		setHidden(next);
		localStorage.setItem(hiddenWelcomeKey, JSON.stringify(next));
		setRemoved(true);
		localStorage.setItem('verrazano_welcome_removed', 'true');
	};

	const restore = (id: WelcomeFileId) => {
		const next = hidden.filter((item) => item !== id);
		setHidden(next);
		localStorage.setItem(hiddenWelcomeKey, JSON.stringify(next));
	};

	const dismissGuide = () => {
		setGuideOpen(false);
		localStorage.setItem(firstRunDismissedKey, 'true');
	};

	return { order, hidden, opened, moved, removed, guideOpen, markOpened, move, hide, restore, dismissGuide };
}
