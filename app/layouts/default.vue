<script setup lang="ts">
import AppFooter from "~/components/AppFooter.vue";
import AppHeader from "~/components/AppHeader.vue";
import AppNavbar from "~/components/AppNavbar.vue";
</script>

<template>
	<UContainer class="!px-0">
		<AppHeader />

		<div class="pt-[90px] pb-[90px]">
			<slot />

			<AppFooter />
		</div>

		<AppNavbar />
	</UContainer>
</template>
