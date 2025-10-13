<script setup lang="ts">
import AppBanner from "./AppBanner.vue";

const hasBanner = ref(true);

defineProps({
	title: {
		type: String,
		required: true,
	},
	backTo: {
		type: String,
		required: true,
	},
});
</script>

<template>
	<AppBanner v-if="hasBanner" @closed="hasBanner = false" />
	<div
		class="w-full max-w-(--ui-container) h-auto flex items-center justify-between px-0 py-3 sm:px-2 sm:py-4 bg-primary shadow-lg sticky z-10 shrink-0"
		:class="{ 'top-[0]': !hasBanner, 'top-15': hasBanner }"
	>
		<div class="relative w-full flex items-center justify-center">
			<UButton variant="link" square :to="backTo" class="absolute left-2">
				<UIcon name="lucide-chevron-left" class="text-[24px] sm:text-[32px] text-white" />
			</UButton>

			<div class="text-[14px] sm:text-[18px] text-white font-medium">{{ title }}</div>

			<div class="absolute right-2 flex items-center justify-end">
				<slot name="actions" />
			</div>
		</div>
	</div>
</template>
