<script setup lang="ts">
definePageMeta({
	middleware: ["auth"],
});

useHead({
	title: "Menu | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout :name="isDesktop ? 'desktop' : 'mobile'">
		<LazyDesktopMenu v-if="isDesktop" />
		<LazyMobileMenu v-else />
	</NuxtLayout>
</template>
