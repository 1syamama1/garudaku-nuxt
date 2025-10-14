<script setup lang="ts">
import { useEvents, useNews } from "#imports";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";

definePageMeta({
	middleware: ["auth"],
});

useHead({
	title: "Home | Orado",
	meta: [
		{ name: "description", content: "Orado adalah platform yang menyediakan berbagai macam event dan turnamen." },
		{ name: "keywords", content: "orado, event, turnamen, platform" },
	],
	link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
});

const userStore = useUserStore();
const dayjs = useDayjs();

const activeCategory = ref("Semua");

// Use composables for data fetching
const { tournaments, eventCategories } = useEvents();
const { news } = useNews();

const bp = useBreakpoints(breakpointsTailwind);
const isDesktop = ref(false);

onMounted(() => {
	isDesktop.value = bp.greaterOrEqual("lg").value;
});

await callOnce(userStore.fetchUser);
</script>

<template>
	<div class="w-full h-full flex flex-1 flex-col items-center justify-start gap-8 bg-white pt-4 pb-20">
		<div class="w-full flex flex-col items-center justify-center gap-8 px-4">
			<LazyUserInformation />

			<LazyHomeCategory />

			<!-- Banner -->
			<NuxtImg src="https://assets.garudaku.com/contents/len2025/7667325651757670645.webp" class="w-full object-cover rounded-lg" />
		</div>

		<!-- Tournament & Events -->
		<div class="w-full flex flex-col items-start justify-center gap-4">
			<div class="text-sm sm:text-base leading-none text-black font-bold uppercase px-4">TURNAMEN DAN EVENT</div>

			<div class="w-full flex items-center justify-start gap-2 overflow-x-auto px-4">
				<button
					v-for="category in eventCategories"
					:key="category"
					@click="activeCategory = category"
					class="w-auto px-3 sm:px-4 py-1.5 rounded-md text-xs font-bold shrink-0"
					:class="{
						'bg-primary text-white': activeCategory === category,
						'bg-[#f2f2f2] text-black': activeCategory !== category,
					}"
				>
					{{ category }}
				</button>
			</div>

			<!-- Tournament Carousel -->
			<div v-if="tournaments?.length > 0" class="w-full">
				<UCarousel v-slot="{ item }" align="start" :items="tournaments" :ui="{ viewport: 'px-4', item: 'basis-[70%]' }">
					<NuxtLink :to="`/tournaments/${item.id}`" class="block">
						<NuxtImg
							:src="item.game_icon ?? 'https://assets.garudaku.com/tournaments/68e5e0c4e4b23_default.png'"
							class="rounded-lg w-full h-32 sm:h-48 object-cover"
							loading="lazy"
						/>
						<div class="mt-2 text-xs sm:text-sm font-semibold text-gray-700">{{ item.room_name }}</div>
						<div class="text-xs text-gray-500">{{ dayjs(item.start_time).format("DD MMMM YYYY, HH:mm") }}</div>
					</NuxtLink>
				</UCarousel>
			</div>

			<!-- Empty State -->
			<div v-else class="w-full flex flex-col items-center justify-center gap-4 py-12 px-4">
				<div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
					<UIcon name="i-lucide-trophy" class="text-3xl text-gray-400" />
				</div>
				<div class="text-center">
					<div class="text-sm sm:text-base font-semibold text-gray-700 mb-1">Belum Ada Tournament</div>
					<div class="text-xs sm:text-sm text-gray-500">Tournament akan segera hadir, pantau terus ya!</div>
				</div>
			</div>
		</div>

		<!-- Berita -->
		<div class="w-full flex flex-col items-start justify-center gap-4">
			<div class="w-full flex items-center justify-between">
				<div class="text-sm sm:text-base leading-none text-black font-bold uppercase px-4">BERITA ORADO</div>
				<ULink to="/news" class="flex items-center justify-center text-muted">
					<div class="text-sm sm:text-base text-neutral font-medium">Berita Lainnya</div>
					<UIcon name="i-lucide-chevron-right" class="text-lg sm:text-2xl text-neutral" />
				</ULink>
			</div>

			<UCarousel v-slot="{ item }" align="start" :items="news" class="w-full" :ui="{ viewport: 'px-4', item: 'basis-[45%]' }">
				<NuxtLink :to="item.link" class="w-full flex flex-col items-start justify-center gap-2">
					<NuxtImg :src="item.image" class="w-full h-20 sm:h-32 object-cover rounded-md" loading="lazy" />

					<div class="w-full flex flex-col items-start justify-center gap-1">
						<div class="w-auto flex items-center justify-start gap-2">
							<UBadge v-for="tag in item.tags" :label="tag" size="xs" />
						</div>

						<div class="text-xs sm:text-sm text-neutral font-medium">{{ item.label }}</div>
						<div class="text-xs text-dimmed font-medium">{{ item.posttime }}</div>
					</div>
				</NuxtLink>
			</UCarousel>
		</div>

		<LazyAppFooter />
	</div>
</template>
