import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
	const environment = loadEnv(mode, '.', '');
	return {
		plugins: [react(), tailwindcss()],
		define: {
			'process.env.API_KEY': JSON.stringify(environment.GEMINI_API_KEY || '')
		},
		resolve: {
			alias: { '@': path.resolve(__dirname, 'src') }
		},
		server: {
			host: '0.0.0.0',
			port: 5173,
			proxy: {
				'/api': 'http://127.0.0.1:3000',
				'/health': 'http://127.0.0.1:3000'
			}
		},
		build: {
			outDir: '../openbridge-agent/ui',
			emptyOutDir: true
		}
	};
});
