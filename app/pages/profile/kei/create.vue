<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

useHead({
	title: "KEI Registration | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout name="clean">
		<LazyDesktopCreateKEI v-if="isDesktop" />
		<LazyMobileCreateKEI v-else />
	</NuxtLayout>
</template>
