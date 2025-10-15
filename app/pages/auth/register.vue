<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
    title: "Register | Orado",
});

const { isDesktop } = useScreen();
</script>

<template>
    <NuxtLayout name="clean">
        <DesktopRegister v-if="isDesktop" />
        <LazyMobileRegister v-else />
    </NuxtLayout>
</template>
