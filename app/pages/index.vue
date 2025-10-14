<script setup lang="ts">
useHead({
	title: "Home | Orado",
	meta: [
		{ name: "description", content: "Orado adalah platform yang menyediakan berbagai macam event dan turnamen." },
		{ name: "keywords", content: "orado, event, turnamen, platform" },
	],
	link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
});

const { isDesktop } = useScreen();
const userStore = useUserStore();

await callOnce(async () => {
	if (userStore.isAuthenticated) {
		await userStore.fetchUser();
	}
});
</script>

<template>
	<NuxtLayout :name="isDesktop ? 'desktop' : 'mobile'">
		<LazyDesktopHome v-if="isDesktop" />
		<LazyMobileHome v-else />
	</NuxtLayout>
</template>
