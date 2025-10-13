<script setup lang="ts">
const items = [
	// {
	// 	label: "Liga Esports Nasional",
	// 	image: "https://assets.garudaku.com/contents/dashboard/10150440951752466464.webp",
	// 	link: "/len2025",
	// },
	// {
	// 	label: "LEN Pelajar",
	// 	image: "https://assets.garudaku.com/contents/lenp2025/13418066661755244566.webp",
	// 	link: "/lenp2025",
	// },
	// {
	// 	label: "Liga UKM",
	// 	image: "https://assets.garudaku.com/contents/liga-ukm-2025/12276933891755591270.webp",
	// 	link: "/liga-ukm-2025",
	// },
	// {
	// 	label: "Ekskul",
	// 	image: "https://assets.garudaku.com/contents/dashboard/16614718161715067476.png",
	// 	link: "/ekskul",
	// },
	// {
	// 	label: "KEI",
	// 	image: "https://assets.garudaku.com/contents/dashboard/12349871121715067496.png",
	// 	link: "/profile/kei/create",
	// },
	{
		label: "Lisensi",
		image: "https://assets.garudaku.com/contents/dashboard/17589093691715067521.png",
		link: "/licensing",
	},
	{
		label: "Esports Masterclass",
		image: "https://assets.garudaku.com/contents/dashboard/4528251061715067545.png",
		link: "/academy",
	},
	{
		label: "Berita",
		image: "https://assets.garudaku.com/contents/dashboard/13150231551715067564.png",
		link: "/berita",
	},
	{
		label: "Kalender",
		image: "https://assets.garudaku.com/contents/dashboard/99628361715067584.png",
		link: "/calender-esports",
	},
	{
		label: "Top Up",
		image: "https://assets.garudaku.com/contents/dashboard/13751503671715067602.png",
		link: "/top-up",
	},
	{
		label: "Tiket",
		image: "https://assets.garudaku.com/contents/dashboard/6984871461717061872.png",
		link: "/ticket",
	},
	{
		label: "Feeds",
		image: "https://assets.garudaku.com/contents/dashboard/18308581211717060831.png",
		link: "/feed",
	},
	{
		label: "Komunitas",
		image: "https://assets.garudaku.com/contents/dashboard/12280548441717060805.png",
		link: "/community",
	},
];
</script>

<template>
	<div class="w-full grid grid-cols-4 sm:grid-cols-5 gap-1 px-2 py-4 bg-[#f8f8f8] rounded-lg">
		<ULink v-for="item in items" :key="item.label" :to="item.link" class="flex flex-col items-center justify-start text-neutral gap-1">
			<NuxtImg :src="item.image" class="w-8 sm:w-12 aspect-square object-contain" />
			<div class="text-2xs sm:text-xs text-neutral text-center text-balance">{{ item.label }}</div>
		</ULink>
	</div>
</template>
