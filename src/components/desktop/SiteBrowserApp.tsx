//B"H
//Boruch Hashem
//Blessed is He

import { ExternalLink, Globe2, LoaderCircle, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPreview } from '../../api/previewClient';

interface SiteBrowserAppProps {
	initialUrl?: string;
}

/**
 * Browser wraps local apps in one clean rounded preview. The Awtsmoos renews
 * source and frame; Awtsmoos.com keeps loading, failure, and success explicit.
 */
export default function SiteBrowserApp({ initialUrl = '' }: SiteBrowserAppProps) {
	const [url, setUrl] = useState(initialUrl || 'http://localhost:5173');
	const [frameUrl, setFrameUrl] = useState('');
	const [message, setMessage] = useState('');
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (!initialUrl) {
			return;
		}
		setUrl(initialUrl);
		void openPreview(initialUrl);
	}, [initialUrl]);

	const openPreview = async (targetUrl = url) => {
		setLoading(true);
		setMessage('');
		try {
			const preview = await createPreview({ type: 'app', url: targetUrl, ttlMinutes: 60, title: 'Browser preview' });
			setFrameUrl(new URL(preview.sharePath, window.location.origin).toString());
		} catch (cause) {
			setFrameUrl('');
			setMessage(cause instanceof Error ? cause.message : 'Could not open this local site.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="flex h-full min-h-0 flex-col bg-[#eef0f3] p-3">
			<div className="flex min-h-14 shrink-0 items-center gap-2 rounded-[1.25rem] bg-white px-3 shadow-[0_10px_35px_rgba(15,23,42,.07)]">
				<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500"><Globe2 className="h-4 w-4" /></span>
				<input value={url} onChange={(event) => setUrl(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') void openPreview(); }} placeholder="http://localhost:5173" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-xs text-neutral-700 outline-none" />
				<button onClick={() => void openPreview()} className="flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-white">{loading ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}{loading ? 'Opening…' : 'Open'}</button>
				{frameUrl && <a href={frameUrl} target="_blank" rel="noreferrer" aria-label="Open preview in new tab" className="rounded-xl bg-neutral-100 p-2.5 text-neutral-500 hover:bg-neutral-200"><ExternalLink className="h-4 w-4" /></a>}
			</div>

			<div className="mt-3 min-h-0 flex-1 overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_60px_rgba(15,23,42,.08)]">
				{frameUrl ? <iframe title="Site preview" src={frameUrl} className="h-full w-full border-0" sandbox="allow-forms allow-modals allow-popups allow-scripts allow-same-origin" /> : <BrowserEmpty message={message} />}
			</div>
		</div>
	);
}

function BrowserEmpty({ message }: { message: string }) {
	return (
		<div className="flex h-full items-center justify-center p-8 text-center">
			<div className="max-w-sm">
				<span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400"><Globe2 className="h-5 w-5" /></span>
				<h2 className="m-0 mt-5 text-sm font-semibold text-neutral-800">Preview a local app</h2>
				<p className={`m-0 mt-2 text-xs leading-5 ${message ? 'text-rose-500' : 'text-neutral-400'}`}>{message || 'Enter a localhost URL. OpenBridge creates a scoped preview and loads it here.'}</p>
			</div>
		</div>
	);
}
