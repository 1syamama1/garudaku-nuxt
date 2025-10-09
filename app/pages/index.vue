<script setup lang="ts">
import AppFooter from "~/components/AppFooter.vue";
import HomeCategory from "~/components/HomeCategory.vue";
import UserInformation from "~/components/UserInformation.vue";

const activeCategory = ref("Semua");
const eventCategories = [
	"Semua",
	"Segera",
	"Lokapala",
	"PUBG Mobile",
	"PES",
	"Free Fire",
	"Mobile Legends",
	"Valorant",
	"Apex Legends",
	"Call of Duty",
	"Fortnite",
	"Overwatch",
	"League of Legends",
];
const events = [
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

const news = [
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
</script>

<template>
	<div class="w-full h-full flex flex-col items-center justify-start gap-8 bg-white pt-4 pb-20">
		<div class="w-full flex flex-col items-center justify-center gap-8 px-4">
			<UserInformation />

			<HomeCategory />

			<!-- Banner -->
			<NuxtImg src="https://assets.garudaku.com/contents/len2025/7667325651757670645.webp" class="w-full object-cover rounded-lg" />
		</div>

		<!-- Tournament & Events -->
		<div class="w-full flex flex-col items-start justify-center gap-4">
			<div class="text-[16px] leading-none text-black font-bold uppercase px-4">TURNAMEN DAN EVENT</div>

			<div class="w-full flex items-center justify-start gap-2 overflow-x-auto px-4">
				<button
					v-for="category in eventCategories"
					:key="category"
					@click="activeCategory = category"
					class="w-auto px-4 py-1.5 rounded-md text-[12px] font-bold shrink-0"
					:class="{
						'bg-primary text-white': activeCategory === category,
						'bg-[#f2f2f2] text-black': activeCategory !== category,
					}"
				>
					{{ category }}
				</button>
			</div>

			<UCarousel v-slot="{ item }" wheelGestures align="start" :items="events" :ui="{ viewport: 'px-4', item: 'basis-[70%]' }">
				<NuxtLink :to="item.link">
					<NuxtImg :src="item.image" class="rounded-lg" loading="lazy" />
				</NuxtLink>
			</UCarousel>
		</div>

		<!-- Berita -->
		<div class="w-full flex flex-col items-start justify-center gap-4">
			<div class="w-full flex items-center justify-between">
				<div class="text-[16px] leading-none text-black font-bold uppercase px-4">BERITA GARUDAKU</div>
				<ULink to="/profile/edit" class="flex items-center justify-center text-muted">
					<div class="text-[16px] text-neutral font-medium">Berita Lainnya</div>
					<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
				</ULink>
			</div>

			<UCarousel
				v-slot="{ item }"
				wheelGestures
				align="start"
				:items="news"
				class="w-full"
				:ui="{ viewport: 'px-4', item: 'basis-[45%]' }"
			>
				<NuxtLink :to="item.link" class="w-full flex flex-col items-start justify-center gap-2">
					<NuxtImg :src="item.image" class="w-full h-[128px] object-cover rounded-md" loading="lazy" />

					<div class="w-full flex flex-col items-start justify-center gap-1">
						<div class="w-auto flex items-center justify-start gap-2">
							<UBadge v-for="tag in item.tags" :label="tag" size="xs" />
						</div>

						<div class="text-[14px] text-neutral font-medium">{{ item.label }}</div>
						<div class="text-[12px] text-dimmed font-medium">{{ item.posttime }}</div>
					</div>
				</NuxtLink>
			</UCarousel>
		</div>

		<AppFooter />
	</div>
</template>
