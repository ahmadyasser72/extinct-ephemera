// @ts-check
import { defineConfig, envField } from "astro/config";

import netlify from "@astrojs/netlify";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	adapter: netlify(),
	output: "server",

	env: {
		schema: {
			DATABASE_URL: envField.string({
				access: "secret",
				context: "server",
				url: true,
			}),
			DATABASE_AUTH_TOKEN: envField.string({
				access: "secret",
				context: "server",
			}),
		},
	},

	vite: {
		plugins: [tailwindcss()],
	},
});
