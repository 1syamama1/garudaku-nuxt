<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "Lupa Kata Sandi | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout name="clean">
		<LazyDesktopForgotPassword v-if="isDesktop" />
		<LazyMobileForgotPassword v-else />
	</NuxtLayout>
</template>
