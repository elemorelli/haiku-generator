/// <reference types="astro/client" />
// biome-ignore lint/suspicious/noEmptyInterface: must stay an interface (not a type) so it merges with Astro's own ImportMetaEnv declaration and with any env vars added later
interface ImportMetaEnv {}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
