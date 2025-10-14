<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "Complete Your Profile | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout name="clean">
		<LazyDesktopRegister v-if="isDesktop" />
		<LazyMobileRegister v-else />
	</NuxtLayout>
</template>
