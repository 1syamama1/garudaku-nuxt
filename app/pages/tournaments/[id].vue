<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

useHead({
	title: "Tournament Details | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout name="clean">
		<LazyDesktopTournamentDetail v-if="isDesktop" />
		<LazyMobileTournamentDetail v-else />
	</NuxtLayout>
</template>
