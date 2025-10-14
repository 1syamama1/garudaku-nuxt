<script setup lang="ts">
import AppFooter from "./ui/AppFooter.vue";
import EventBannerSlider from "./ui/EventBannerSlider.vue";
import EventCard from "./ui/EventCard.vue";
import TournamentCard from "./ui/TournamentCard.vue";

const activeTab = ref<"turnamen" | "event">("turnamen");

const { events, tournaments } = useEvents();
</script>

<template>
	<div class="w-full h-full flex flex-1 flex-col items-center justify-start bg-white pt-4 pb-20 gap-4">
		<EventBannerSlider :items="tournaments.slice(0, 8)" />

		<!-- Category Tab -->
		<div class="w-full flex items-center justify-center px-2 py-2 bg-[#f1f1f1] divide-x-2 divide-gray-300">
			<UButton
				@click="activeTab = 'turnamen'"
				variant="link"
				block
				class="text-center text-sm sm:text-base text-muted rounded-none"
				:class="{ 'text-primary font-bold': activeTab === 'turnamen' }"
			>
				Turnamen
			</UButton>
			<UButton
				@click="activeTab = 'event'"
				variant="link"
				block
				class="text-center text-sm sm:text-base text-muted rounded-none"
				:class="{ 'text-primary font-bold': activeTab === 'event' }"
			>
				Event
			</UButton>
		</div>

		<template v-if="activeTab === 'turnamen'">
			<div class="w-full h-full flex flex-col items-center justify-start gap-4">
				<TournamentCard v-for="item in tournaments" :key="item.id" :item="item" />
			</div>
		</template>

		<template v-else-if="activeTab === 'event'">
			<div class="w-full h-full flex flex-col items-center justify-start gap-4">
				<EventCard v-for="item in events" :key="item.id" :item="item" />
			</div>
		</template>

		<AppFooter />
	</div>
</template>
