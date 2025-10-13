<script setup lang="ts">
import type { Event } from "#shared/types/api";

const props = defineProps<{
	item: Event;
}>();
</script>

<template>
	<ULink :to="`/events/${item.url}`" class="w-full flex flex-col items-center justify-center px-4">
		<NuxtImg :src="item.image_url" class="w-full h-32 aspect-video object-cover" />

		<div class="w-full flex flex-col items-start justify-center gap-1 px-4 py-2 shadow-lg">
			<div class="w-full flex items-center justify-between">
				<!-- Rating -->
				<div class="flex items-center">
					<UIcon
						v-for="index in 5"
						:key="index"
						name="i-heroicons-star-solid"
						:class="index <= 0 ? 'text-yellow-500' : 'text-gray-300'"
					/>
				</div>

				<div class="text-sm text-gray-500">{{ item.location }}</div>
			</div>

			<div class="text-sm sm:text-base text-black font-bold">{{ item.title }}</div>

			<div class="w-full flex items-center justify-start gap-2">
				<!-- Date -->
				<div class="flex items-center justify-start gap-1">
					<UIcon name="i-heroicons-calendar-days-solid" class="text-gray-500" />
					<div class="text-xs sm:text-sm text-gray-500">{{ $dayjs(item.start_datetime).format("MMMM D, YYYY") }}</div>
				</div>

				<!-- Time -->
				<div class="flex items-center justify-start gap-1">
					<UIcon name="i-heroicons-clock-solid" class="text-gray-500" />
					<div class="text-xs sm:text-sm text-gray-500">{{ $dayjs(item.start_datetime).format("h:mm A") }}</div>
				</div>
			</div>
		</div>
	</ULink>
</template>
