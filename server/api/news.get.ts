import type { ApiResponse, NewsItem } from "#shared/types/api";

export default defineEventHandler(async (event): Promise<ApiResponse<NewsItem[]>> => {
	const news: NewsItem[] = [
		{
			label: "Mobile Legends Bangka Belitung Esports Gelar Turnamen kadita Starlight",
			image: "https://assets.garudaku.com/news/689b41d903503_default.jpeg",
			link: "/article/72bc8070-7780-11f0-8336-fa163ec233f3",
			tags: [],
			posttime: "2 bulan yang lalu",
		},
		{
			label: "YP KIDS Juarai Event M6 Community Hero Mobile Legends Bangka Belitung Esports",
			image: "https://assets.garudaku.com/news/6767af24677d8_default.jpeg",
			link: "/article/8607c97a-c02c-11ef-82bf-06f9299a461e",
			tags: [],
			posttime: "10 bulan yang lalu",
		},
		{
			label: "Community Hero Mobile Legends Bangka Belitung Esports Gelar Turnamen dan Watch Party Pre Heat M6",
			image: "https://assets.garudaku.com/news/6762d8a855e71_default.jpeg",
			link: "/article/542ccb92-bd4a-11ef-9c9f-fa163ec23374",
			tags: [],
			posttime: "10 bulan yang lalu",
		},
		{
			label: "Grand Final Liga Esports Nasional Pelajar 2024 Game EAFC Mobile - Empat Sekolah Terbaik Siap Bertarung Demi Memperebutkan Gelar Juara",
			image: "https://assets.garudaku.com/news/6736c7839cc63_default.jpeg",
			link: "/article/3e4cc90c-a306-11ef-82f6-fa163ec23374",
			tags: ["Liga Esports Nasional Pelajar 2024", "EAFC Mobile"],
			posttime: "setahun yang lalu",
		},
		{
			label: "Liga 1 Esports Nasional 2024 Siap Digelar, Saksikan 14 Tim Terbaik Bertarung Memperebutkan Tahta Juara!",
			image: "https://assets.garudaku.com/news/66fceb7caa7dd_default.jpeg",
			link: "/article/962d2440-8089-11ef-bd6b-0242a462d419",
			tags: ["Liga Esports Nasional 2024", "Liga 1 Esports Nasional"],
			posttime: "setahun yang lalu",
		},
		{
			label: "Liga 2 Esports Nasional 2024: Dewa United Academy dan Mad Kings Sukses Promosi ke Liga 1! Akhir Dramatis Liga 2 Esports Nasional 2024!",
			image: "https://assets.garudaku.com/news/66fa1ab324805_default.jpeg",
			link: "/article/f6c1908e-7edb-11ef-9413-02422c7e1153",
			tags: ["Liga Esports Nasional 2024", "Liga 2 Esports Nasional"],
			posttime: "setahun yang lalu",
		},
		{
			label: "Liga 2 Esports Nasional 2024: Dewa United Academy Kembali Pimpin Klasemen Setelah Kalahkan Kings Beyond di Hari Kedua Minggu Terakhir",
			image: "https://assets.garudaku.com/news/66fa1a6729d78_default.png",
			link: "/article/c9b3e754-7edb-11ef-a39f-0242ccdf487a",
			tags: ["Liga Esports Nasional 2024", "Liga 2 Esports Nasional"],
			posttime: "setahun yang lalu",
		},
		{
			label: "Liga 2 Esports Nasional 2024 Memasuki Minggu Terakhir: Holy Esports Memimpin, Persaingan di Papan Atas Memanas",
			image: "https://assets.garudaku.com/news/66fa1a27277d1_default.png",
			link: "/article/a39269ba-7edb-11ef-aafb-0242a462d419",
			tags: ["Liga Esports Nasional 2024", "Liga 2 Esports Nasional"],
			posttime: "setahun yang lalu",
		},
		{
			label: "Liga 2 Esports Nasional 2024: Dewa United Academy Pimpin Klasemen Jelang Minggu Terakhir",
			image: "https://assets.garudaku.com/news/66fa19c4d7539_default.png",
			link: "/article/68f3f76a-7edb-11ef-bcef-0242a462d419",
			tags: ["Liga Esports Nasional 2024", "Liga 2 Esports Nasional"],
			posttime: "setahun yang lalu",
		},
		{
			label: "Persaingan Memanas: Dewa United Academy dan Kings Beyond Bersaing Ketat di Puncak Klasemen Liga 2 Esports Nasional 2024",
			image: "https://assets.garudaku.com/news/66fa197f4f20e_default.png",
			link: "/article/3f7d52be-7edb-11ef-a44a-0242a462d419",
			tags: ["Liga Esports Nasional 2024", "Liga 2 Esports Nasional"],
			posttime: "setahun yang lalu",
		},
	];

	return {
		data: news,
		success: true,
	};
});
