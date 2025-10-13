<script setup lang="ts">
import { LazyAlertModal } from "#components";
import AppBanner from "./AppBanner.vue";

const hasBanner = ref<boolean>(false);

const overlay = useOverlay();
const modal = overlay.create(LazyAlertModal);

const showNotAvailableAlert = () => {
	modal.open({
		title: "Not Available",
		description: "This feature is not available yet.",
	});
};
</script>

<template>
	<AppBanner v-if="hasBanner" @closed="hasBanner = false" />
	<div
		class="w-full max-w-(--ui-container) h-16 flex items-center justify-between px-2 py-3 bg-white shadow-lg sticky z-10"
		:class="{ 'top-[0]': !hasBanner, 'top-15': hasBanner }"
	>
		<ULink to="/">
			<LazyNuxtImg src="https://assets.garudaku.com/platform/img/garudaku-color.50e3df9.svg" class="h-8 object-contain" />
		</ULink>

		<div v-if="true" class="w-auto flex items-center justify-center gap-1">
			<UButton @click="showNotAvailableAlert" variant="link" color="neutral" size="xl" icon="i-lucide-search" />
			<UButton @click="showNotAvailableAlert" variant="link" color="neutral" size="xl" icon="i-lucide-bell" />
			<UButton @click="showNotAvailableAlert" variant="link" color="neutral" size="xl" icon="i-lucide-message-square-more" />
			<UButton @click="showNotAvailableAlert" variant="link" color="neutral" size="xl" icon="i-lucide-shopping-basket" />
		</div>
	</div>
</template>
