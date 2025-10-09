<script setup lang="ts">
import AppBanner from "~/components/AppBanner.vue";
import AppFooter from "~/components/AppFooter.vue";
import AppHeader from "~/components/AppHeader.vue";
import AppNavbar from "~/components/AppNavbar.vue";
</script>

<template>
	<UContainer class="!px-0">
		<AppHeader />

		<slot />

		<AppNavbar />
	</UContainer>
</template>
