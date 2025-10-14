<script setup lang="ts">
import AppBanner from "./AppBanner.vue";

const hasBanner = ref<boolean>(false);

defineProps({
	title: {
		type: String,
		required: false,
	},
	backTo: {
		type: String,
		required: true,
	},
	transparent: {
		type: Boolean,
		required: false,
		default: false,
	},
});
</script>

<template>
	<AppBanner v-if="hasBanner" @closed="hasBanner = false" />
	<div
		class="w-full max-w-(--ui-container) h-15 flex items-center justify-between px-0 py-3 sm:px-2 sm:py-4 sticky z-10 shrink-0"
		:class="{ 'top-[0]': !hasBanner, 'top-15': hasBanner, 'bg-primary': !transparent, 'bg-transparent': transparent }"
	>
		<div class="relative w-full flex items-center justify-center">
			<UButton variant="link" square :to="backTo" class="absolute left-2">
				<UIcon
					name="lucide-chevron-left"
					class="text-2xl sm:text-3xl"
					:class="{ 'text-white': !transparent, 'text-black': transparent }"
				/>
			</UButton>

			<div class="text-sm sm:text-lg font-medium" :class="{ 'text-white': !transparent, 'text-black': transparent }">{{ title }}</div>

			<div class="absolute right-2 flex items-center justify-end">
				<slot name="actions" />
			</div>
		</div>
	</div>
</template>
