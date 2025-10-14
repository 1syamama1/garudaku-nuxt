<script setup lang="ts">
definePageMeta({
	layout: "clean",
});

useHead({
	title: "Edit Profile | Orado",
});

const { isDesktop } = useScreen();
</script>
<template>
	<NuxtLayout name="clean">
		<LazyDesktopEditProfile v-if="isDesktop" />
		<LazyMobileEditProfile v-else />
	</NuxtLayout>
</template>
