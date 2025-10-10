<script setup lang="ts">
import { useEvents, useNews } from "#imports";
import AppFooter from "~/components/AppFooter.vue";
import HomeCategory from "~/components/HomeCategory.vue";
import UserInformation from "~/components/UserInformation.vue";

const userStore = useUserStore();

const activeCategory = ref("Semua");

// Use composables for data fetching
const { tournaments, eventCategories } = useEvents();
const { news } = useNews();

definePageMeta({
	middleware: ["auth"],
});

useHead({
	title: "Home | Garudaku",
	meta: [
		{ name: "description", content: "Garudaku adalah platform yang menyediakan berbagai macam event dan turnamen." },
		{ name: "keywords", content: "garudaku, event, turnamen, platform" },
	],
	link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
});

await callOnce(userStore.fetchUser);
</script>

<template>
	<div class="w-full h-full flex flex-1 flex-col items-center justify-start gap-8 bg-white pt-4 pb-20">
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

			<UCarousel v-slot="{ item }" align="start" :items="tournaments.slice(10)" :ui="{ viewport: 'px-4', item: 'basis-[70%]' }">
				<NuxtLink :to="`/tournaments/${item.link}`">
					<NuxtImg :src="item.banner" class="rounded-lg" loading="lazy" />
				</NuxtLink>
			</UCarousel>
		</div>

		<!-- Berita -->
		<div class="w-full flex flex-col items-start justify-center gap-4">
			<div class="w-full flex items-center justify-between">
				<div class="text-[16px] leading-none text-black font-bold uppercase px-4">BERITA GARUDAKU</div>
				<ULink to="/news" class="flex items-center justify-center text-muted">
					<div class="text-[16px] text-neutral font-medium">Berita Lainnya</div>
					<UIcon name="i-lucide-chevron-right" class="text-[24px] text-neutral" />
				</ULink>
			</div>

			<UCarousel v-slot="{ item }" align="start" :items="news" class="w-full" :ui="{ viewport: 'px-4', item: 'basis-[45%]' }">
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
