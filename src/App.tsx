//B"H

import { Menu, PanelRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { loadSession, logoutAccount, type AuthUser } from './api/authClient';
import ActivityRail from './components/ActivityRail';
import AuthView from './components/AuthView';
import DesktopView from './components/DesktopView';
import FuturePlansView from './components/FuturePlansView';
import LandingPage from './components/LandingPage';
import MissionControlView from './components/MissionControlView';
import ProjectsView from './components/ProjectsView';
import SettingsView from './components/SettingsView';
import SetupInstructionsView from './components/SetupInstructionsView';
import Sidebar from './components/Sidebar';
import TrainingView from './components/TrainingView';
import VerraToggle from './components/VerraToggle';
import WorkspaceView from './components/WorkspaceView';

type SessionState = 'loading' | 'anonymous' | 'authenticated';

const guestKey = 'verrazano_guest_mode';
const guestUser: AuthUser = {
	id: 'guest',
	email: 'guest@local.verrazano',
	displayName: 'Guest',
	createdAt: new Date(0).toISOString()
};

export default function App() {
	const [sessionState, setSessionState] = useState<SessionState>('loading');
	const [user, setUser] = useState<AuthUser | null>(null);
	const [showAuth, setShowAuth] = useState(false);
	const [currentTab, setCurrentTab] = useState('desktop');
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [activityOpen, setActivityOpen] = useState(false);
	const [bridgeConnected, setBridgeConnected] = useState(false);

	useEffect(() => {
		if (localStorage.getItem(guestKey) === 'true') {
			setUser(guestUser);
			setSessionState('authenticated');
			return;
		}
		void loadSession().then((nextUser) => {
			setUser(nextUser);
			setSessionState(nextUser ? 'authenticated' : 'anonymous');
		}).catch(() => setSessionState('anonymous'));
	}, []);

	useEffect(() => {
		const navigate = (event: Event) => {
			const tab = (event as CustomEvent<{ tab?: string }>).detail?.tab;
			if (!tab) return;
			if (tab === 'accounts' || tab === 'tools') {
				setCurrentTab('setup');
				window.setTimeout(() => window.dispatchEvent(new CustomEvent('openbridge:section', { detail: { section: tab === 'accounts' ? 'connections' : 'tools' } })), 0);
				return;
			}
			setCurrentTab(tab);
		};
		const openVerra = () => setActivityOpen(true);
		window.addEventListener('openbridge:navigate', navigate);
		window.addEventListener('openbridge:open-verra', openVerra);
		return () => {
			window.removeEventListener('openbridge:navigate', navigate);
			window.removeEventListener('openbridge:open-verra', openVerra);
		};
	}, []);

	useEffect(() => {
		if (sessionState !== 'authenticated') return;
		const source = new EventSource('/api/openbridge/events');
		source.addEventListener('ready', () => setBridgeConnected(true));
		source.onerror = () => setBridgeConnected(false);
		return () => source.close();
	}, [sessionState]);

	const authenticated = (nextUser: AuthUser) => {
		localStorage.removeItem(guestKey);
		setUser(nextUser);
		setSessionState('authenticated');
		setShowAuth(false);
	};
	const skipAccount = () => {
		localStorage.setItem(guestKey, 'true');
		setUser(guestUser);
		setSessionState('authenticated');
		setShowAuth(false);
		setCurrentTab('desktop');
	};
	const logout = async () => {
		localStorage.removeItem(guestKey);
		await logoutAccount().catch(() => undefined);
		setUser(null);
		setSessionState('anonymous');
		setCurrentTab('desktop');
		setActivityOpen(false);
	};

	if (sessionState === 'loading') return <div className="flex min-h-screen items-center justify-center bg-[#f4f4f2] text-xs text-neutral-400">Opening Verrazano…</div>;
	if (sessionState === 'anonymous' && showAuth) return <AuthView onAuthenticated={authenticated} onSkip={skipAccount} onBack={() => setShowAuth(false)} />;
	if (sessionState === 'anonymous') return <LandingPage onEnterConsole={() => setShowAuth(true)} />;

	const content = currentTab === 'desktop' ? <DesktopView />
		: currentTab === 'mission' ? <MissionControlView />
			: currentTab === 'projects' ? <ProjectsView />
				: currentTab === 'plans' ? <FuturePlansView plans={[]} onAddPlan={() => undefined} onRemovePlan={() => undefined} />
					: currentTab === 'training' ? <TrainingView documents={[]} examples={[]} preferredTone="concise" onAddDocument={() => undefined} onRemoveDocument={() => undefined} onAddExample={() => undefined} onRemoveExample={() => undefined} onSelectTone={() => undefined} />
						: currentTab === 'setup' ? <SetupInstructionsView />
							: currentTab === 'settings' ? <SettingsView onReset={() => undefined} />
								: <WorkspaceView />;

	return <>
		<div className="flex h-screen w-screen overflow-hidden bg-[#f7f7f8] text-neutral-900">
			<div className={`md:flex ${sidebarOpen ? 'fixed inset-y-0 left-0 z-50 flex bg-white shadow-2xl' : 'hidden'} h-full shrink-0 md:relative`}><Sidebar currentTab={currentTab} setCurrentTab={(tab) => { setCurrentTab(tab); setSidebarOpen(false); }} accounts={[]} onShowLandingPage={() => void logout()} /></div>
			{sidebarOpen && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-black/30 md:hidden" onClick={() => setSidebarOpen(false)} />}
			<section className="flex min-w-0 flex-1 flex-col overflow-hidden">
				<header className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4 md:hidden"><button aria-label="Open navigation" onClick={() => setSidebarOpen(true)} className="cursor-pointer rounded-xl p-2 hover:bg-neutral-100"><Menu className="h-5 w-5" /></button><button onClick={() => setCurrentTab('desktop')} className="cursor-pointer text-sm font-semibold">Verrazano</button><button aria-label="Open Verra" onClick={() => setActivityOpen(true)} className="cursor-pointer rounded-xl p-2 hover:bg-neutral-100"><PanelRight className="h-5 w-5" /></button></header>
				<div className="min-h-0 flex-1">{content}</div>
			</section>
			{activityOpen && <div className="pointer-events-none fixed inset-0 z-50"><button aria-label="Close Verra" onClick={() => setActivityOpen(false)} className="pointer-events-auto absolute inset-0 bg-black/25 md:hidden" /><div className="pointer-events-auto absolute inset-3 sm:bottom-4 sm:left-auto sm:right-4 sm:top-4 sm:w-[24rem]"><ActivityRail onCollapse={() => setActivityOpen(false)} /></div></div>}
			{!activityOpen && <VerraToggle connected={bridgeConnected} onClick={() => setActivityOpen(true)} />}
			<span className="sr-only">Signed in as {user?.email}</span>
		</div>
		<Analytics />
	</>;
}
