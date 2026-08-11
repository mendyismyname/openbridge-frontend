export default function InstallerPanel({ commands, steps }: { commands: Record<string, string>; steps: string[] }) {
	return <section className="rounded-2xl border border-neutral-200 bg-white p-4">
		<h3 className="m-0 text-sm font-bold">Agent installer</h3>
		<div className="mt-3 space-y-3">
			{Object.entries(commands).map(([label, command]) => <div key={label}>
				<p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-neutral-500">{label}</p>
				<pre className="overflow-auto rounded-xl bg-neutral-950 p-3 text-[10px] text-white">{command}</pre>
			</div>)}
		</div>
		<ol className="mt-4 list-decimal space-y-2 pl-5 text-xs text-neutral-600">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
	</section>;
}
