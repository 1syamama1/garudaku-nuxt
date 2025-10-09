import type { ApiResponse, Event } from "#shared/types/api";

export default defineEventHandler(async (event): Promise<ApiResponse<Event[]>> => {
	const events: Event[] = [
		{
			label: "Turnamen Mlbb By Discord Gstore",
			image: "https://assets.garudaku.com/tournaments/68e5e0c4e4b23_default.png",
			link: "/tournaments/turnamen-mlbb-by--discord-gstore-",
		},
		{
			label: "Liga Esports Nasional Pelajar 2025 Mlbb",
			image: "https://assets.garudaku.com/tournaments/689ae214838f3_default.jpeg",
			link: "/tournaments/series/liga-esports-nasional-pelajar-2025---mlbb-",
		},
		{
			label: "Liga 3 Esports Nasional 2025 Kualifikasi Terbuka",
			image: "https://assets.garudaku.com/tournaments/687762b8a2071_default.png",
			link: "/tournaments/series/liga-3-esports-nasional-2025---kualifikasi-terbuka",
		},
		{
			label: "Liga 3 Esports Nasional 2025 Jalur Solo Team",
			image: "https://assets.garudaku.com/tournaments/687762a5eda3b_default.png",
			link: "/tournaments/series/liga-3-esports-nasional-2025---jalur-solo-team",
		},
		{
			label: "Liga Esports Nasional Pelajar 2025 Honor Of Kings",
			image: "https://assets.garudaku.com/tournaments/689ae229970ba_default.jpeg",
			link: "/tournaments/series/liga-esports-nasional-pelajar-2025---honor-of-kings",
		},
		{
			label: "Garudaku Tournament Honor Of Kings",
			image: "https://assets.garudaku.com/tournaments/687070f7c29b9_default.png",
			link: "/tournaments/garudaku-tournament---honor-of-kings",
		},
		{
			label: "Garudaku Tournament Solo",
			image: "https://assets.garudaku.com/tournaments/684a61b0c1d48_default.jpeg",
			link: "/tournaments/garudaku-tournament-solo",
		},
		{
			label: "2025 School Summer Cup Pubg Mobile Battle Royale",
			image: "https://assets.garudaku.com/tournaments/684274c9ada4b_default.jpeg",
			link: "/tournaments/series/2025-school-summer-cup---pubg-mobile-battle-royale",
		},
		{
			label: "2025 School Summer Cup Pubg Mobile Wow Solo",
			image: "https://assets.garudaku.com/tournaments/6842750116942_default.jpeg",
			link: "/tournaments/2025-school-summer-cup---pubg-mobile-wow-solo",
		},
		{
			label: "Garudaku Tournament",
			image: "https://assets.garudaku.com/tournaments/682a9f845b7ea_default.png",
			link: "/tournaments/garudaku-tournament",
		},
	];

	return {
		data: events,
		success: true,
	};
});
