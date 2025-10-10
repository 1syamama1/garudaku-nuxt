<script setup lang="ts">
import HeaderNav from "~/components/HeaderNav.vue";

definePageMeta({
	layout: "clean",
	middleware: ["auth"],
});

useHead({
	title: "Berita | Garudaku",
});
</script>

<template>
	<HeaderNav title="News" backTo="/" />
</template>
