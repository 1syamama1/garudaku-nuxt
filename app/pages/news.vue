<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["auth"],
});

useHead({
	title: "Berita | Orado",
});
</script>

<template>
	<LazyHeaderNav title="News" backTo="/" />
</template>
