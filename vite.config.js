import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';
import fs from "fs";

export default defineConfig(() => {
	const PORT = process.env.APP_ENV == "dev" ? 5911 : 8811;

	if (process.env.APP_ENV == "dev") {
		return {
			plugins: [
				sveltekit({
					// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
					// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
					// See https://kit.svelte.dev/docs/adapters for more information about adapters.
					adapter: adapter()
				})
			],
			server: { port: PORT },
			preview: { port: PORT }
		}
	} else {
		return {
			plugins: [sveltekit()],
			server: {
				port: PORT,
				https: {
					key:  fs.readFileSync(process.env.HOME + "/.certs/toralv.dev/privkey.pem"),
					cert: fs.readFileSync(process.env.HOME + "/.certs/toralv.dev/cert.pem")
				},

			},
			preview: { port: PORT }
		}
	}

	return {};
});
