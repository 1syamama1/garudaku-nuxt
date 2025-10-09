<script setup lang="ts">
import AppBanner from "./AppBanner.vue";

const hasBanner = ref(true);
</script>

<template>
	<AppBanner v-if="hasBanner" @closed="hasBanner = false" />
	<div
		class="w-full max-w-(--ui-container) h-auto flex items-center justify-between px-2 py-3 bg-white shadow-lg sticky z-10"
		:class="{ 'top-[0]': !hasBanner, 'top-15': hasBanner }"
	>
		<ULink to="/">
			<LazyNuxtImg src="https://assets.garudaku.com/platform/img/garudaku-color.50e3df9.svg" class="h-[30px] object-contain" />
		</ULink>

		<div class="w-auto flex items-center justify-center gap-1">
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-search" />
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-bell" />
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-message-square-more" />
			<UButton variant="link" color="neutral" size="xl" icon="i-lucide-shopping-basket" />
		</div>
	</div>
</template>
