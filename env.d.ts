interface ImportMetaEnv {
	readonly APP_ENV: "dev" | "staging" | "production";
	readonly NITRO_PORT: number;

	readonly NUXT_REDIS_HOST: string;
	readonly NUXT_REDIS_PASSWORD?: string;
	readonly NUXT_REDIS_PORT: number;
	readonly NUXT_REDIS_DB: number;

	readonly NUXT_DB_CONNECTION: string;
	readonly NUXT_DB_HOST: string;
	readonly NUXT_DB_PORT: number;
	readonly NUXT_DB_USERNAME: string;
	readonly NUXT_DB_PASSWORD?: string;
	readonly NUXT_DB_NAME: string;

	readonly SUPERNOVA_API_BASE_URL: string;
	readonly SUPERNOVA_API_CLIENT_ID: string;
	readonly SUPERNOVA_API_CLIENT_SECRET: string;
	readonly SUPERNOVA_API_CLIENT_TOKEN: string;
	readonly SUPERNOVA_API_PASSWORD_ID: string;
	readonly SUPERNOVA_API_PASSWORD_SECRET: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
