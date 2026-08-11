//B"H

const imageExtensions = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico', 'avif']);
const videoExtensions = new Set(['mp4', 'webm', 'mov', 'm4v']);
const audioExtensions = new Set(['mp3', 'wav', 'ogg', 'm4a']);
const siteExtensions = new Set(['html', 'htm']);

export type WorkspaceFileKind = 'image' | 'video' | 'audio' | 'site' | 'code';

export function workspaceFileKind(filePath: string): WorkspaceFileKind {
	const extension = filePath.split('.').pop()?.toLowerCase() || '';
	if (imageExtensions.has(extension)) return 'image';
	if (videoExtensions.has(extension)) return 'video';
	if (audioExtensions.has(extension)) return 'audio';
	if (siteExtensions.has(extension)) return 'site';
	return 'code';
}
