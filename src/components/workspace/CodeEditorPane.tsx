//B"H
//Boruch Hashem
//Blessed is He

import { CodeIcon, File01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Editor, { type OnMount } from '@monaco-editor/react';
import { useEffect, useRef } from 'react';

export interface EditorDocument {
	path: string;
	content: string;
	savedContent: string;
	bytes: number;
	modifiedAt: string;
}

interface CodeEditorPaneProps {
	document: EditorDocument;
	writable: boolean;
	saving: boolean;
	onChange: (content: string) => void;
	onSave: () => void;
}

/**
 * The editor is a dark vessel for exact letters. The Awtsmoos renews every
 * glyph and cursor movement, while Awtsmoos.com keeps the user's approved file
 * boundary visible through a calm rounded frame and reliable save command.
 */
export default function CodeEditorPane({ document, writable, saving, onChange, onSave }: CodeEditorPaneProps) {
	const dirty = document.content !== document.savedContent;
	const saveRef = useRef(onSave);
	const writableRef = useRef(writable);

	useEffect(() => {
		saveRef.current = onSave;
	}, [onSave]);

	useEffect(() => {
		writableRef.current = writable;
	}, [writable]);

	const mount: OnMount = (editor, monaco) => {
		editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
			if (writableRef.current) {
				saveRef.current();
			}
		});
	};

	return (
		<section className="flex h-full min-h-0 flex-col bg-[#090b0e] text-white">
			<header className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 bg-white/[.025] px-4">
				<div className="flex min-w-0 items-center gap-2">
					<HugeiconsIcon icon={File01Icon} size={17} strokeWidth={1.7} className="shrink-0 text-white/30" />
					<span className="truncate text-xs font-semibold text-white/80">{document.path}</span>
					{dirty && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />}
				</div>
				<div className="flex items-center gap-3">
					<span className="hidden text-[10px] text-white/30 sm:inline">{languageFor(document.path)}</span>
					<button
						onClick={onSave}
						disabled={!writable || !dirty || saving}
						className="rounded-xl bg-white px-3 py-1.5 text-[11px] font-semibold text-neutral-950 shadow-[0_8px_24px_rgba(255,255,255,.08)] disabled:bg-white/[.06] disabled:text-white/20"
					>
						{saving ? 'Saving…' : 'Save'}
					</button>
				</div>
			</header>

			<div className="min-h-0 flex-1 bg-[#090b0e]">
				<Editor
					path={document.path}
					value={document.content}
					language={languageFor(document.path)}
					onChange={(value) => onChange(value || '')}
					onMount={mount}
					theme="vs-dark"
					options={{
						readOnly: !writable,
						fontSize: 13,
						lineHeight: 21,
						fontLigatures: true,
						fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace",
						minimap: { enabled: false },
						overviewRulerLanes: 0,
						scrollBeyondLastLine: false,
						stickyScroll: { enabled: false },
						foldingHighlight: false,
						renderLineHighlight: 'line',
						padding: { top: 18, bottom: 18 },
						wordWrap: 'off',
						automaticLayout: true,
						bracketPairColorization: { enabled: true }
					}}
				/>
			</div>

			<footer className="flex h-7 shrink-0 items-center justify-between border-t border-white/10 bg-white/[.02] px-4 text-[10px] text-white/30">
				<span className="flex items-center gap-1.5">
					<HugeiconsIcon icon={CodeIcon} size={13} strokeWidth={1.6} />
					{writable ? 'Editable through OpenBridge' : 'Read only'}
				</span>
				<span>{document.content.split('\n').length} lines · {formatBytes(new Blob([document.content]).size)}</span>
			</footer>
		</section>
	);
}

function languageFor(filePath: string) {
	const extension = filePath.split('.').pop()?.toLowerCase();
	const languages: Record<string, string> = {
		js: 'javascript',
		jsx: 'javascript',
		ts: 'typescript',
		tsx: 'typescript',
		json: 'json',
		css: 'css',
		html: 'html',
		md: 'markdown',
		py: 'python',
		sh: 'shell',
		yaml: 'yaml',
		yml: 'yaml',
		xml: 'xml',
		sql: 'sql'
	};
	return languages[extension || ''] || 'plaintext';
}

function formatBytes(bytes: number) {
	return bytes < 1024 ? `${bytes} B` : `${Math.round(bytes / 1024)} KB`;
}
