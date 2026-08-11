//B"H

import { useState } from 'react';
import {
	loginAccount,
	registerAccount,
	requestOtp,
	verifyOtp,
	type AuthUser
} from '../api/authClient';

interface AuthViewProps {
	onAuthenticated: (user: AuthUser) => void;
	onSkip: () => void;
	onBack: () => void;
}

type AuthMode = 'signin' | 'register' | 'otp';

const inputClass = 'w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-neutral-500';

export default function AuthView({ onAuthenticated, onSkip, onBack }: AuthViewProps) {
	const [mode, setMode] = useState<AuthMode>('signin');
	const [email, setEmail] = useState('');
	const [displayName, setDisplayName] = useState('');
	const [secret, setSecret] = useState('');
	const [secretType, setSecretType] = useState<'password' | 'pin'>('password');
	const [code, setCode] = useState('');
	const [codeSent, setCodeSent] = useState(false);
	const [devCode, setDevCode] = useState('');
	const [message, setMessage] = useState('');
	const [busy, setBusy] = useState(false);

	const submit = async () => {
		if (!email.trim() || busy) return;
		setBusy(true);
		setMessage('');
		try {
			if (mode === 'register') {
				const user = await registerAccount({ email, displayName, secret, secretType });
				if (user) onAuthenticated(user);
			} else if (mode === 'signin') {
				const user = await loginAccount({ email, secret });
				if (user) onAuthenticated(user);
			} else if (!codeSent) {
				const result = await requestOtp(email);
				setCodeSent(true);
				setDevCode(result.devCode || '');
				setMessage(result.delivery === 'email' ? 'Check your email for the code.' : 'Development code generated below.');
			} else {
				const user = await verifyOtp(email, code);
				if (user) onAuthenticated(user);
			}
		} catch (cause) {
			setMessage(cause instanceof Error ? cause.message : 'Sign-in failed.');
		} finally {
			setBusy(false);
		}
	};

	return <main className="flex min-h-screen items-center justify-center bg-[#f4f4f2] p-5">
		<section className="w-full max-w-md rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-[0_30px_80px_rgba(20,20,18,.12)] sm:p-8">
			<button onClick={onBack} className="text-[10px] font-semibold text-neutral-400 hover:text-neutral-900">← Back</button>
			<div className="mt-8"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-950 text-sm font-semibold text-white">V</div><h1 className="m-0 mt-6 text-3xl font-semibold tracking-[-.04em]">Welcome to Verrazano.</h1><p className="m-0 mt-3 text-sm leading-6 text-neutral-500">Sign in with a password, a short PIN, or a one-time email code.</p></div>
			<nav className="mt-7 grid grid-cols-3 rounded-xl bg-neutral-100 p-1">{(['signin', 'register', 'otp'] as const).map((item) => <button key={item} onClick={() => { setMode(item); setMessage(''); setCodeSent(false); }} className={`rounded-lg px-3 py-2 text-[10px] font-semibold capitalize ${mode === item ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500'}`}>{item === 'otp' ? 'Email code' : item}</button>)}</nav>
			<div className="mt-5 space-y-3">{mode === 'register' && <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Display name" className={inputClass} />}<input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" type="email" autoComplete="email" className={inputClass} />{mode !== 'otp' && <><div className="grid grid-cols-2 gap-2"><button onClick={() => setSecretType('password')} className={`rounded-xl border px-3 py-2.5 text-[10px] font-semibold ${secretType === 'password' ? 'border-neutral-500 bg-neutral-50' : 'border-neutral-200 text-neutral-500'}`}>Password</button><button onClick={() => setSecretType('pin')} className={`rounded-xl border px-3 py-2.5 text-[10px] font-semibold ${secretType === 'pin' ? 'border-neutral-500 bg-neutral-50' : 'border-neutral-200 text-neutral-500'}`}>PIN</button></div><input value={secret} onChange={(event) => setSecret(event.target.value)} placeholder={secretType === 'pin' ? '4–12 digit PIN' : 'Password'} type="password" inputMode={secretType === 'pin' ? 'numeric' : 'text'} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} className={inputClass} /></>}{mode === 'otp' && codeSent && <input value={code} onChange={(event) => setCode(event.target.value)} placeholder="6-digit code" inputMode="numeric" className={inputClass} />}{devCode && <div className="rounded-xl bg-amber-50 px-3 py-3 text-xs text-amber-800">Development code: <strong>{devCode}</strong></div>}<button onClick={() => void submit()} disabled={busy || !email.trim()} className="w-full rounded-xl bg-neutral-950 px-4 py-3 text-sm font-semibold text-white disabled:opacity-30">{busy ? 'Working…' : mode === 'register' ? 'Create account' : mode === 'otp' ? codeSent ? 'Verify code' : 'Send code' : 'Sign in'}</button>{message && <p className="m-0 text-xs leading-5 text-neutral-500">{message}</p>}</div>
			<div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-neutral-200" /><span className="text-[9px] font-semibold uppercase tracking-[.16em] text-neutral-400">or</span><span className="h-px flex-1 bg-neutral-200" /></div>
			<button onClick={onSkip} className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50">Continue without an account</button>
			<p className="m-0 mt-3 text-center text-[10px] leading-4 text-neutral-400">You can set up an account later from Settings.</p>
		</section>
	</main>;
}
