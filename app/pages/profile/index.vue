<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

useHead({
	title: "Profile | Orado",
});

const { isDesktop } = useScreen();
</script>
<template>
	<NuxtLayout name="clean">
		<LazyDesktopProfile v-if="isDesktop" />
		<LazyMobileProfile v-else />
	</NuxtLayout>
</template>
