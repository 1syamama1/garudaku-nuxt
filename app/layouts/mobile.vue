<script setup lang="ts">
import AppHeader from "~/components/mobile/ui/AppHeader.vue";
import AppNavbar from "~/components/mobile/ui/AppNavbar.vue";
</script>

<template>
	<div class="relative w-full min-h-screen max-w-xl mx-auto">
		<AppHeader />

		<slot />

		<AppNavbar />
	</div>
</template>
