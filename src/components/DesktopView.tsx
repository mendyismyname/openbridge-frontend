//B"H
//Boruch Hashem
//Blessed is He

import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import type { StudioAppRecord } from '../api/studioAppsClient';
import { loadRoots } from '../api/workspaceClient';
import DesktopActiveContent from './desktop/DesktopActiveContent';
import DesktopContextMenu, { type DesktopContextTarget } from './desktop/DesktopContextMenu';
import DesktopIconGrid from './desktop/DesktopIconGrid';
import DesktopWindow from './desktop/DesktopWindow';
import { loadWallpaperId, systemApps, wallpapers, type DesktopAppId, type WallpaperId } from './desktop/desktopCatalog';
import { launchStudioWithIntent, type StudioLaunchIntent } from './desktop/studio/studioLaunchIntent';
import { useDesktopApps } from './desktop/useDesktopApps';
import { useDesktopWelcome } from './desktop/useDesktopWelcome';
import FirstRunGuide from './desktop/welcome/FirstRunGuide';
import WelcomeDesktopFiles from './desktop/welcome/WelcomeDesktopFiles';
import { welcomeFiles, type WelcomeFileId } from './desktop/welcome/welcomeFiles';

interface ContextMenuState {
	x: number;
	y: number;
	target: DesktopContextTarget;
}

/**
 * The desktop is a rounded field of bounded choices. The Awtsmoos recreates
 * every icon and window; Awtsmoos.com keeps the whole field softly contained.
 */
export default function DesktopView() {
	const [activeApp, setActiveApp] = useState<DesktopAppId | null>(null);
	const [activeWelcome, setActiveWelcome] = useState<WelcomeFileId | null>(null);
	const [rootCount, setRootCount] = useState(0);
	const [browserUrl, setBrowserUrl] = useState('');
	const [wallpaperId, setWallpaperId] = useState<WallpaperId>(loadWallpaperId);
	const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
	const [time, setTime] = useState(() => new Date());
	const desktopApps = useDesktopApps(activeApp);
	const welcome = useDesktopWelcome();
	const wallpaper = useMemo(() => wallpapers.find((item) => item.id === wallpaperId) || wallpapers[0], [wallpaperId]);
	const title = activeWelcome ? welcomeFiles.find((item) => item.id === activeWelcome)?.name || 'Welcome' : systemApps.find((item) => item.id === activeApp)?.name || '';

	useEffect(() => {
		const timer = window.setInterval(() => setTime(new Date()), 30000);
		void loadRoots().then((roots) => setRootCount(roots.length)).catch(() => setRootCount(0));
		return () => window.clearInterval(timer);
	}, []);

	const openSystem = (id: DesktopAppId) => {
		setContextMenu(null);
		setActiveWelcome(null);
		setActiveApp(id);
	};
	const openWelcome = (id: WelcomeFileId) => {
		setActiveApp(null);
		setActiveWelcome(id);
		welcome.markOpened();
	};
	const openPreview = (url: string) => {
		setBrowserUrl(url);
		openSystem('browser');
	};
	const openBuiltApp = (app: StudioAppRecord) => app.previewUrl ? openPreview(app.previewUrl) : openSystem('apps');
	const launchStudio = (intent?: StudioLaunchIntent) => {
		openSystem('studio');
		if (intent) window.setTimeout(() => launchStudioWithIntent(intent), 0);
	};
	const closeWindow = () => {
		setActiveApp(null);
		setActiveWelcome(null);
	};
	const openContext = (event: MouseEvent, target: DesktopContextTarget) => {
		event.preventDefault();
		event.stopPropagation();
		setContextMenu({ x: event.clientX, y: event.clientY, target });
	};
	const selectWallpaper = (id: WallpaperId) => {
		setWallpaperId(id);
		localStorage.setItem('verrazano_wallpaper', id);
		setContextMenu(null);
	};
	const openBridge = () => window.dispatchEvent(new CustomEvent('openbridge:navigate', { detail: { tab: 'setup' } }));
	const openVerra = () => window.dispatchEvent(new CustomEvent('openbridge:open-verra'));

	return (
		<main className="h-full bg-[#eef0f3] p-3">
			<section onContextMenu={(event) => !activeApp && !activeWelcome && openContext(event, { kind: 'desktop' })} className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-[2rem] bg-cover bg-center text-white shadow-[0_28px_90px_rgba(15,23,42,.18)]" style={{ backgroundImage: wallpaper.background }}>
				<div className="absolute inset-0 bg-black/10" />
				<header className="relative z-10 flex h-11 shrink-0 items-center justify-between border-b border-white/15 bg-black/20 px-4 backdrop-blur-xl"><button onClick={closeWindow} className="rounded-xl px-2 py-1 text-xs font-semibold hover:bg-white/10">Verrazano Desktop</button><div className="flex items-center gap-3 rounded-full bg-black/15 px-3 py-1.5 text-[10px] text-white/75"><span className="h-2 w-2 rounded-full bg-emerald-400" />{time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</div></header>
				<div className="relative z-10 min-h-0 flex-1">
					{!activeApp && !activeWelcome && <DesktopIconGrid apps={desktopApps.apps} order={desktopApps.order} hiddenSystemApps={desktopApps.hiddenSystemApps} welcomeFiles={<WelcomeDesktopFiles order={welcome.order} hidden={welcome.hidden} onOpen={openWelcome} onMove={welcome.move} onHide={welcome.hide} />} onMove={desktopApps.move} onOpenSystem={openSystem} onOpenBuiltApp={openBuiltApp} onContextSystem={(event, appId) => openContext(event, { kind: 'system', appId })} onContextBuilt={(event, app) => openContext(event, { kind: 'built', app })} />}
					{(activeApp || activeWelcome) && <DesktopWindow title={title} onClose={closeWindow}><DesktopActiveContent activeApp={activeApp} activeWelcome={activeWelcome} apps={desktopApps.apps} hiddenSystemApps={desktopApps.hiddenSystemApps} hiddenWelcome={welcome.hidden} browserUrl={browserUrl} onAppsChange={desktopApps.setApps} onOpenSystem={openSystem} onOpenWelcome={openWelcome} onLaunchStudio={launchStudio} onRestoreSystem={desktopApps.restoreSystemApp} onRestoreWelcome={welcome.restore} onOpenPreview={openPreview} onOpenBridge={openBridge} onOpenVerra={openVerra} /></DesktopWindow>}
					{welcome.guideOpen && !activeApp && !activeWelcome && <FirstRunGuide openedWelcome={welcome.opened} movedFile={welcome.moved} removedFile={welcome.removed} connectedWorkspace={rootCount > 0} createdApp={desktopApps.apps.length > 0} onOpenWelcome={() => openWelcome('start-here')} onOpenBridge={openBridge} onOpenStudio={() => launchStudio()} onDismiss={welcome.dismissGuide} />}
				</div>
				{contextMenu && <DesktopContextMenu {...contextMenu} wallpaper={wallpaperId} onClose={() => setContextMenu(null)} onWallpaperChange={selectWallpaper} onOpenSystem={openSystem} onHideSystem={(id) => { desktopApps.hideSystemApp(id); setContextMenu(null); }} onOpenBuilt={openBuiltApp} onHideBuilt={(app) => void desktopApps.hideBuiltApp(app).finally(() => setContextMenu(null))} />}
			</section>
		</main>
	);
}
