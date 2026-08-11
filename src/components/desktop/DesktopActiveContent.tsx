//B"H
//Boruch Hashem
//Blessed is He

import type { StudioAppRecord } from '../../api/studioAppsClient';
import WorkspaceView from '../WorkspaceView';
import ComputerAccessPanel from '../tools/ComputerAccessPanel';
import AppsFolderApp from './AppsFolderApp';
import ShellCommandApp from './ShellCommandApp';
import SiteBrowserApp from './SiteBrowserApp';
import StudioApp from './StudioApp';
import type { DesktopAppId } from './desktopCatalog';
import type { StudioLaunchIntent } from './studio/studioLaunchIntent';
import WelcomeDocumentView from './welcome/WelcomeDocumentView';
import type { WelcomeFileId } from './welcome/welcomeFiles';

interface DesktopActiveContentProps {
	activeApp: DesktopAppId | null;
	activeWelcome: WelcomeFileId | null;
	apps: StudioAppRecord[];
	hiddenSystemApps: DesktopAppId[];
	hiddenWelcome: WelcomeFileId[];
	browserUrl: string;
	onAppsChange: (apps: StudioAppRecord[]) => void;
	onOpenSystem: (id: DesktopAppId) => void;
	onOpenWelcome: (id: WelcomeFileId) => void;
	onLaunchStudio: (intent?: StudioLaunchIntent) => void;
	onRestoreSystem: (id: DesktopAppId) => void;
	onRestoreWelcome: (id: WelcomeFileId) => void;
	onOpenPreview: (url: string) => void;
	onOpenBridge: () => void;
	onOpenVerra: () => void;
}

/**
 * One window receives many possible contents. The Awtsmoos does not multiply
 * the essence when the view changes; Awtsmoos.com simply reveals the vessel
 * appropriate to the user's present action.
 */
export default function DesktopActiveContent(props: DesktopActiveContentProps) {
	if (props.activeWelcome) {
		return <WelcomeDocumentView fileId={props.activeWelcome} onLaunchStudio={props.onLaunchStudio} onOpenBridge={props.onOpenBridge} onOpenVerra={props.onOpenVerra} />;
	}
	if (props.activeApp === 'studio') return <StudioApp onOpenPreview={props.onOpenPreview} />;
	if (props.activeApp === 'apps') {
		return <AppsFolderApp apps={props.apps} hiddenSystemApps={props.hiddenSystemApps} hiddenWelcome={props.hiddenWelcome} onAppsChange={props.onAppsChange} onRestoreSystem={props.onRestoreSystem} onRestoreWelcome={props.onRestoreWelcome} onOpenSystem={props.onOpenSystem} onOpenWelcome={props.onOpenWelcome} onOpenPreview={props.onOpenPreview} />;
	}
	if (props.activeApp === 'files') return <WorkspaceView />;
	if (props.activeApp === 'browser') return <SiteBrowserApp initialUrl={props.browserUrl} />;
	if (props.activeApp === 'shell') return <ShellCommandApp />;
	return <div className="h-full overflow-y-auto p-5"><ComputerAccessPanel /></div>;
}
