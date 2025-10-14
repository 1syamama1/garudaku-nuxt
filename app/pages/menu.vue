<script setup lang="ts">
import { LazyAlertModal } from "#components";

definePageMeta({
	middleware: ["auth"],
});

useHead({
	title: "Menu | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout :name="isDesktop ? 'desktop' : 'mobile'" fallback="clean">
		<LazyDesktopMenu v-if="isDesktop" />
		<LazyMobileMenu v-else />
	</NuxtLayout>
</template>
