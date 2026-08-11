//B"H

import { Image } from 'lucide-react';
import { wallpapers, type WallpaperId } from './desktopCatalog';

interface WallpaperPickerProps {
	value: WallpaperId;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onChange: (value: WallpaperId) => void;
}

export default function WallpaperPicker({ value, open, onOpenChange, onChange }: WallpaperPickerProps) {
	return <div className="absolute bottom-4 right-4 z-30">
		{open && <div className="mb-2 w-72 rounded-2xl border border-white/20 bg-black/45 p-3 shadow-2xl backdrop-blur-xl"><p className="m-0 px-1 text-[9px] font-semibold uppercase tracking-[.16em] text-white/55">Wallpaper</p><div className="mt-3 grid grid-cols-2 gap-2">{wallpapers.map((item) => <button key={item.id} onClick={() => onChange(item.id)} className={`rounded-xl border p-1 text-left ${value === item.id ? 'border-white' : 'border-white/15'}`}><span className="block h-16 rounded-lg bg-cover bg-center" style={{ backgroundImage: item.background }} /><span className="mt-1.5 block px-1 text-[9px] font-medium text-white/80">{item.name}</span></button>)}</div></div>}
		<button aria-label="Change wallpaper" onClick={() => onOpenChange(!open)} className="rounded-xl border border-white/20 bg-black/35 p-2.5 text-white shadow-lg backdrop-blur-xl"><Image className="h-4 w-4" /></button>
	</div>;
}
