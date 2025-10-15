<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "Login | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
    <NuxtLayout name="clean">
        <DesktopAuth v-if="isDesktop" />
        <LazyMobileAuth v-else />
    </NuxtLayout>
</template>
