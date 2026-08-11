//B"H

import { HugeiconsIcon } from '@hugeicons/react';
import { Key01Icon, Link01Icon } from '@hugeicons/core-free-icons';
import { useMemo, useState } from 'react';

type ToolSecret = { id: string; name: string; username: string; secret: string };
const STORAGE_KEY = 'openbridge_tool_keychain_v1';

export default function CredentialsVault() {
	const [password, setPassword] = useState('');
	const [items, setItems] = useState<ToolSecret[] | null>(null);
	const [name, setName] = useState('');
	const [username, setUsername] = useState('');
	const [secret, setSecret] = useState('');
	const [message, setMessage] = useState('');
	const hasVault = useMemo(() => Boolean(localStorage.getItem(STORAGE_KEY)), [items]);

	const unlock = async () => {
		try {
			const stored = localStorage.getItem(STORAGE_KEY);
			setItems(stored ? await decryptVault(stored, password) : []);
			setMessage('');
		} catch {
			setMessage('That password could not unlock this vault.');
		}
	};
	const persist = async (next: ToolSecret[]) => {
		localStorage.setItem(STORAGE_KEY, await encryptVault(next, password));
		setItems(next);
	};
	const add = async () => {
		if (!items || !name.trim() || !secret.trim()) return;
		await persist([{ id: crypto.randomUUID(), name: name.trim(), username: username.trim(), secret }, ...items]);
		setName('');
		setUsername('');
		setSecret('');
	};

	if (items === null) return <section className="mx-auto max-w-sm rounded-3xl bg-white p-6 text-center"><HugeiconsIcon icon={Key01Icon} size={28} strokeWidth={1.6} className="mx-auto text-neutral-400" /><h2 className="m-0 mt-4 text-base font-semibold">{hasVault ? 'Unlock credentials' : 'Create credential vault'}</h2><p className="m-0 mt-2 text-xs leading-5 text-neutral-500">Credentials stay encrypted in this browser and are revealed only after you unlock them.</p><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Master password" className="mt-5 w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><button disabled={!password} onClick={() => void unlock()} className="mt-3 w-full rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white disabled:opacity-30">{hasVault ? 'Unlock' : 'Create vault'}</button>{message && <p className="m-0 mt-3 text-xs text-rose-600">{message}</p>}</section>;

	return <div className="grid gap-5 xl:grid-cols-[22rem_minmax(0,1fr)]"><section className="rounded-3xl bg-white p-5"><div className="flex items-start gap-3"><HugeiconsIcon icon={Link01Icon} size={20} strokeWidth={1.7} className="mt-0.5 text-neutral-400" /><div><h2 className="m-0 text-sm font-semibold">Add credential</h2><p className="m-0 mt-1 text-xs text-neutral-500">Store a key for an approved tool connection.</p></div></div><div className="mt-5 space-y-3"><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Tool name" className="w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Account label" className="w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><input type="password" value={secret} onChange={(event) => setSecret(event.target.value)} placeholder="API key or password" className="w-full rounded-xl bg-neutral-100 px-3 py-3 text-xs outline-none" /><button onClick={() => void add()} className="w-full rounded-xl bg-neutral-950 px-4 py-3 text-xs font-semibold text-white">Encrypt and save</button></div></section><section className="rounded-3xl bg-white p-5"><div className="flex items-center justify-between"><div><h2 className="m-0 text-sm font-semibold">Saved credentials</h2><p className="m-0 mt-1 text-xs text-neutral-500">Secrets remain hidden after unlock.</p></div><button onClick={() => { setItems(null); setPassword(''); }} className="text-[10px] font-semibold text-neutral-500">Lock</button></div><div className="mt-4 divide-y divide-neutral-100">{items.map((item) => <article key={item.id} className="flex items-center justify-between gap-4 py-4"><div><p className="m-0 text-xs font-semibold">{item.name}</p><p className="m-0 mt-1 text-[10px] text-neutral-400">{item.username || 'No account label'} · secret stored</p></div><button onClick={() => void persist(items.filter((entry) => entry.id !== item.id))} className="text-[10px] font-semibold text-rose-600">Remove</button></article>)}{items.length === 0 && <p className="py-8 text-center text-xs text-neutral-400">No saved credentials.</p>}</div></section></div>;
}

async function deriveKey(password: string, salt: Uint8Array) {
	const source = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
	return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, source, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function encryptVault(items: ToolSecret[], password: string) {
	const salt = crypto.getRandomValues(new Uint8Array(16));
	const iv = crypto.getRandomValues(new Uint8Array(12));
	const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await deriveKey(password, salt), new TextEncoder().encode(JSON.stringify(items)));
	return JSON.stringify({ salt: toBase64(salt), iv: toBase64(iv), data: toBase64(new Uint8Array(encrypted)) });
}
async function decryptVault(raw: string, password: string) {
	const vault = JSON.parse(raw) as { salt: string; iv: string; data: string };
	const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(vault.iv) }, await deriveKey(password, fromBase64(vault.salt)), fromBase64(vault.data));
	return JSON.parse(new TextDecoder().decode(clear)) as ToolSecret[];
}
const toBase64 = (value: Uint8Array) => btoa(String.fromCharCode(...value));
const fromBase64 = (value: string) => Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
