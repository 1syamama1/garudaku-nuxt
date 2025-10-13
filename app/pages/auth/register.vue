<script setup lang="ts">
definePageMeta({
	layout: "clean",
	middleware: ["guest"],
});

useHead({
	title: "Complete Your Profile | Orado",
});
</script>

<template>
	<LazyProfileForm />
</template>
