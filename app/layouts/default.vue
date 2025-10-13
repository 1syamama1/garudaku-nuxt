<script setup lang="ts">
import AppHeader from "~/components/AppHeader.vue";
import AppNavbar from "~/components/AppNavbar.vue";
</script>

<template>
	<AppHeader />
		<slot />
	<AppNavbar />
</template>
