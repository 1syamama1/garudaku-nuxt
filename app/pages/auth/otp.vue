<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "OTP | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
	<NuxtLayout name="clean">
		<LazyDesktopOTP v-if="isDesktop" />
		<LazyMobileOTP v-else />
	</NuxtLayout>
</template>
