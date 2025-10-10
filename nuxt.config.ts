// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },

	experimental: {
		asyncEntry: true,
		asyncContext: true,
		sharedPrerenderData: true,
		lazyHydration: true,
	},

	runtimeConfig: {
		// Redis Config
		redisHost: "127.0.0.1",
		redisPort: 6379,
		redisPassword: undefined,
		redisDb: 0,

		// Database Config
		dbConnection: "postgresql",
		dbHost: "127.0.0.1",
		dbPort: 5432,
		dbUsername: "postgres",
		dbPassword: "postgres",
		dbName: "garudaku",

		// Session Config
		// session: {
		// 	name: "auth-session",
		// 	password: "superDup3RS3creTPassw0Rd",
		// 	cookie: {
		// 		sameSite: "lax",
		// 		secure: import.meta.env.PROD,
		// 	},
		// },
	},

	modules: [
		"@nuxt/image",
		"@nuxt/scripts",
		"@nuxtjs/device",
		"@nuxtjs/robots",
		"@nuxt/ui",
		"@vueuse/nuxt",
		"@pinia/nuxt",
		"pinia-plugin-persistedstate/nuxt",
		"dayjs-nuxt",
		"nuxt-vitalizer",
		"nuxt-countdown",
	],

	css: ["~/assets/css/main.css"],

	ui: {
		colorMode: false,
	},

	nitro: {
		preset: "bun",
		minify: true,
	},

	$meta: {
		name: "supernova",
	},

	vite: {
		envPrefix: "SUPERNOVA_",
	},

	dayjs: {
		locales: ["en", "id"],
		defaultLocale: "en",
		plugins: ["duration", "relativeTime", "utc", "timezone", "isToday"],
	},

	vitalizer: {
		// Remove the render-blocking entry CSS
		disableStylesheets: "entry",
	},
});
