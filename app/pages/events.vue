<script setup lang="ts">
useHead({
	title: "Tournament & Event | Orado",
});

const { isDesktop } = useScreen();
const { fetchTournaments } = useEvents();

await callOnce(fetchTournaments);
</script>

<template>
	<NuxtLayout :name="isDesktop ? 'desktop' : 'mobile'">
		<LazyDesktopEvents v-if="isDesktop" />
		<LazyMobileEvents v-else />
	</NuxtLayout>
</template>
