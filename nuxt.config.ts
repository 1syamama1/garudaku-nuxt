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

	app: {
		head: {
			title: "Orado",
			meta: [
				{ charset: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{ name: "description", content: "Orado is a platform for managing tournaments." },
				{ name: "format-detection", content: "telephone=no" },
			],
			link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
		},
	},

	components: {
		dirs: [
			{
				path: "~/components/desktop",
				prefix: "Desktop",
			},
      {
        path: "~/components/desktop",
        pathPrefix: false,
      },
			{
				path: "~/components/mobile",
				prefix: "Mobile",
			},
			{
				path: "~/components/shared",
				pathPrefix: false,
			},
		],
	},

	runtimeConfig: {
		// Redis Config
		redis: {
			connection: "redis",
			host: "127.0.0.1",
			port: 6379,
			password: undefined,
			db: 0,
		},

		// Database Config
		db: {
			connection: "postgresql",
			host: "127.0.0.1",
			port: 5432,
			username: "postgres",
			password: "postgres",
			name: "garudaku",
		},

		// SupernovaApi Config
		api: {
			baseURL: process.env.SUPERNOVA_API_BASE_URL,
			clientID: process.env.SUPERNOVA_API_CLIENT_ID,
			clientSecret: process.env.SUPERNOVA_API_CLIENT_SECRET,
			clientToken: process.env.SUPERNOVA_API_CLIENT_TOKEN,
			passwordID: process.env.SUPERNOVA_API_PASSWORD_ID,
			passwordSecret: process.env.SUPERNOVA_API_PASSWORD_SECRET,
		},

		// Session Config
		session: {
			name: "auth-session",
			password: "superDup3RS3creTPassw0Rd",
		},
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

	routeRules: {
		"/api/**": { cors: true },
		"/img/**": { cache: { maxAge: 31536000, headersOnly: true } },
		"/_nuxt/**": { cache: { maxAge: 31536000, headersOnly: true } },
	},

	$meta: {
		name: "supernova",
	},

	dayjs: {
		locales: ["en", "id"],
		defaultLocale: "en",
		plugins: ["duration", "relativeTime", "utc", "timezone", "isToday", "isBetween"],
	},

	vitalizer: {
		// Remove the render-blocking entry CSS
		disableStylesheets: "entry",
	},
});
