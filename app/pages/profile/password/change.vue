<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

useHead({
	title: "Change Password | Orado",
});

const { isDesktop } = useScreen();
</script>
<template>
	<NuxtLayout name="clean">
		<LazyDesktopChangePassword v-if="isDesktop" />
		<LazyMobileChangePassword v-else />
	</NuxtLayout>
</template>
